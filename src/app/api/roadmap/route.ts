/**
 * 로드맵 생성 API Route
 *
 * 비유: '맞춤형 학습 계획표를 만들어주는 상담사'와 같아요.
 * 사용자가 특정 직업을 선택하면, 그 직업으로 가는 로드맵을 생성합니다.
 *
 * 왜 별도 API로 분리했나요?
 * 1. 토큰 절약: 처음 분석 시 10개 직업 추천만, 로드맵은 필요할 때만
 * 2. 빠른 초기 응답: 직업 추천 → 로드맵 순차 로딩
 * 3. 사용자 선택 존중: 관심있는 직업만 상세 정보 제공
 *
 * POST /api/roadmap
 * 요청: { jobTitle: string, preSurveyInfo: PreSurveyInfo }
 * 응답: { success: true, data: CareerRoadmap } 또는 { success: false, error: string }
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { PreSurveyInfo, CareerRoadmap } from "@/types/survey";
import {
  generateRoadmapPrompt,
  extractRoadmapJson,
} from "@/lib/roadmapPrompt";

// Gemini 모델 설정 (analyze API와 동일)
const MODEL_NAME = "gemini-3-pro-preview";

// 요청 타입
interface RoadmapRequest {
  jobTitle: string;
  preSurveyInfo: PreSurveyInfo;
}

// 응답 타입
interface RoadmapSuccessResponse {
  success: true;
  data: CareerRoadmap;
}

interface RoadmapErrorResponse {
  success: false;
  error: string;
}

/**
 * POST 요청 핸들러
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<RoadmapSuccessResponse | RoadmapErrorResponse>> {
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
    const body: RoadmapRequest = await request.json();
    const { jobTitle, preSurveyInfo } = body;

    // 3. 필수 데이터 검증
    if (!jobTitle || !preSurveyInfo) {
      return NextResponse.json(
        {
          success: false,
          error: "직업명과 사용자 정보가 필요합니다.",
        },
        { status: 400 }
      );
    }

    // 4. Gemini AI 초기화
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    // 5. 로드맵 프롬프트 생성
    const prompt = generateRoadmapPrompt(jobTitle, preSurveyInfo);

    // 6. Gemini API 호출 (재시도 로직 포함)
    let result;
    let retryCount = 0;
    const maxRetries = 2;

    while (retryCount <= maxRetries) {
      try {
        console.log(`로드맵 API 호출 시도 ${retryCount + 1}/${maxRetries + 1}: ${jobTitle}`);
        result = await model.generateContent(prompt);
        break;
      } catch (apiError) {
        retryCount++;
        console.error(`로드맵 API 호출 실패 (시도 ${retryCount}):`, apiError);
        if (retryCount > maxRetries) {
          throw apiError;
        }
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
    const jsonString = extractRoadmapJson(responseText);
    let roadmap: CareerRoadmap;

    try {
      roadmap = JSON.parse(jsonString);
    } catch (parseError) {
      console.error("로드맵 JSON 파싱 오류:", parseError);
      console.error("원본 응답:", responseText);
      return NextResponse.json(
        {
          success: false,
          error: "로드맵 생성에 실패했습니다. 다시 시도해주세요.",
        },
        { status: 500 }
      );
    }

    // 9. 결과 검증
    if (!roadmap.phases || roadmap.phases.length === 0) {
      console.error("불완전한 로드맵:", roadmap);
      return NextResponse.json(
        {
          success: false,
          error: "로드맵이 불완전합니다. 다시 시도해주세요.",
        },
        { status: 500 }
      );
    }

    // 10. 성공 응답
    console.log("로드맵 생성 성공:", {
      jobTitle: roadmap.jobTitle,
      totalDuration: roadmap.totalDuration,
      phasesCount: roadmap.phases.length,
    });

    return NextResponse.json({
      success: true,
      data: roadmap,
    });
  } catch (error) {
    console.error("로드맵 API 오류:", error);

    const errorMessage =
      error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";

    return NextResponse.json(
      {
        success: false,
        error: `로드맵 생성 중 오류: ${errorMessage}`,
      },
      { status: 500 }
    );
  }
}
