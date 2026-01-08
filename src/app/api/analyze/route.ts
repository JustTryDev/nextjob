/**
 * AI 분석 API Route
 *
 * 비유: '상담실의 접수창구'와 같아요.
 * 클라이언트에서 설문 데이터를 보내면,
 * 서버에서 Gemini AI에게 분석을 요청하고 결과를 반환합니다.
 *
 * 왜 서버에서 처리하나요?
 * 1. API 키 보안: 클라이언트에서는 API 키가 노출될 수 있음
 * 2. 서버에서만 process.env에 접근 가능
 * 3. Vercel 배포 시에도 안전하게 환경변수 사용 가능
 *
 * POST /api/analyze
 * 요청: { preSurveyInfo, responses }
 * 응답: { success: true, data: AnalysisResult } 또는 { success: false, error: string }
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import {
  AnalyzeRequest,
  AnalysisResult,
  AnalyzeSuccessResponse,
  AnalyzeErrorResponse,
} from "@/types/survey";
import {
  generateAnalysisPrompt,
  extractJsonFromResponse,
} from "@/lib/geminiPrompt";

// Gemini 모델 설정
// 2025년 기준 최신 모델: gemini-3-pro-preview (100만 입력, 64,000 출력 토큰)
// 참고: https://ai.google.dev/gemini-api/docs/gemini-3
const MODEL_NAME = "gemini-3-pro-preview";

/**
 * POST 요청 핸들러
 *
 * 비유: '주문을 받아서 요리하는 주방'과 같아요.
 * 1. 클라이언트에서 주문(설문 데이터)을 받음
 * 2. 요리사(Gemini AI)에게 전달
 * 3. 완성된 요리(분석 결과)를 클라이언트에게 전달
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<AnalyzeSuccessResponse | AnalyzeErrorResponse>> {
  try {
    // 1. API 키 확인
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY가 설정되지 않았습니다.");
      return NextResponse.json(
        {
          success: false,
          error: "서버 설정 오류: API 키가 없습니다.",
        },
        { status: 500 }
      );
    }

    // 2. 요청 본문 파싱
    const body: AnalyzeRequest = await request.json();
    const { preSurveyInfo, responses } = body;

    // 3. 필수 데이터 검증
    if (!preSurveyInfo || !responses || responses.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "필수 데이터가 누락되었습니다.",
        },
        { status: 400 }
      );
    }

    // 4. Gemini AI 초기화
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    // 5. 프롬프트 생성
    const prompt = generateAnalysisPrompt(preSurveyInfo, responses);

    // 6. Gemini API 호출 (재시도 로직 포함)
    let result;
    let retryCount = 0;
    const maxRetries = 2;

    while (retryCount <= maxRetries) {
      try {
        console.log(`Gemini API 호출 시도 ${retryCount + 1}/${maxRetries + 1}`);
        result = await model.generateContent(prompt);
        break; // 성공하면 루프 종료
      } catch (apiError) {
        retryCount++;
        console.error(`API 호출 실패 (시도 ${retryCount}):`, apiError);
        if (retryCount > maxRetries) {
          throw apiError; // 최대 재시도 횟수 초과
        }
        // 재시도 전 잠시 대기 (백오프)
        await new Promise((resolve) => setTimeout(resolve, 1000 * retryCount));
      }
    }

    // 7. 응답 텍스트 추출
    const responseText = result?.response?.text();
    if (!responseText) {
      return NextResponse.json(
        {
          success: false,
          error: "AI 응답이 비어있습니다.",
        },
        { status: 500 }
      );
    }

    // 8. JSON 추출 및 파싱
    const jsonString = extractJsonFromResponse(responseText);
    let analysisResult: AnalysisResult;

    try {
      analysisResult = JSON.parse(jsonString);
    } catch (parseError) {
      console.error("JSON 파싱 오류:", parseError);
      console.error("원본 응답:", responseText);
      return NextResponse.json(
        {
          success: false,
          error: "AI 응답을 파싱할 수 없습니다. 다시 시도해주세요.",
        },
        { status: 500 }
      );
    }

    // 9. 결과 검증 (필수 필드 확인)
    // 주의: roadmaps는 별도 API(/api/roadmap)에서 생성하므로 필수 검증에서 제외
    if (
      !analysisResult.userProfile ||
      !analysisResult.recommendedJobs ||
      !analysisResult.jobsByCategory ||
      !analysisResult.aiAnalysis
    ) {
      console.error("불완전한 분석 결과:", analysisResult);
      return NextResponse.json(
        {
          success: false,
          error: "AI 분석 결과가 불완전합니다. 다시 시도해주세요.",
        },
        { status: 500 }
      );
    }

    // roadmaps가 없으면 빈 배열로 초기화 (별도 API에서 생성)
    if (!analysisResult.roadmaps) {
      analysisResult.roadmaps = [];
    }

    // userProfile 기본값 보장 (AI 응답이 불완전할 경우)
    if (!analysisResult.userProfile.strengths) {
      analysisResult.userProfile.strengths = [];
    }
    if (!analysisResult.userProfile.growthAreas) {
      analysisResult.userProfile.growthAreas = [];
    }

    // 10. 성공 응답
    console.log("분석 성공:", {
      hasUserProfile: !!analysisResult.userProfile,
      recommendedJobsCount: analysisResult.recommendedJobs.length,
      categoriesCount: analysisResult.jobsByCategory.length,
      roadmapsCount: analysisResult.roadmaps.length,
    });

    return NextResponse.json({
      success: true,
      data: analysisResult,
    });
  } catch (error) {
    // 에러 로깅
    console.error("분석 API 오류:", error);

    // 에러 메시지 추출
    const errorMessage =
      error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";

    return NextResponse.json(
      {
        success: false,
        error: `분석 중 오류가 발생했습니다: ${errorMessage}`,
      },
      { status: 500 }
    );
  }
}
