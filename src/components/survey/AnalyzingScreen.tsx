"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSurveyStore } from "@/store/surveyStore";
import { PreSurveyInfo, AnalyzeSuccessResponse, AnalyzeErrorResponse } from "@/types/survey";

/**
 * AI 분석 중 화면
 *
 * 비유: '대기실'과 같아요.
 * AI가 결과를 분석하는 동안 사용자에게
 * "잠시만 기다려주세요"라고 안내하는 화면입니다.
 *
 * 실제 동작:
 * 1. 설문 데이터를 /api/analyze로 전송
 * 2. Gemini AI가 분석 결과를 생성
 * 3. 결과를 전역 상태에 저장
 * 4. 결과 페이지로 이동
 */

// 분석 단계별 메시지
const analyzingSteps = [
  { message: "설문 응답을 분석하고 있어요...", progress: 20 },
  { message: "나의 성향을 파악하고 있어요...", progress: 40 },
  { message: "맞춤 직업을 찾고 있어요...", progress: 60 },
  { message: "AI 대체 가능성을 분석하고 있어요...", progress: 80 },
  { message: "로드맵을 생성하고 있어요...", progress: 95 },
];

export default function AnalyzingScreen() {
  // 현재 단계 인덱스
  const [stepIndex, setStepIndex] = useState(0);
  // 에러 상태
  const [error, setError] = useState<string | null>(null);
  // API 호출 여부 추적
  const apiCalledRef = useRef(false);

  // 페이지 이동을 위한 라우터
  const router = useRouter();

  // 전역 상태
  const {
    preSurveyInfo,
    responses,
    setAnalysisResult,
    setIsAnalyzing,
    setAnalysisError,
  } = useSurveyStore();

  // 현재 단계 정보
  const currentStep = analyzingSteps[stepIndex];

  // API 호출 함수
  const analyzeWithAI = async () => {
    try {
      setIsAnalyzing(true);
      setAnalysisError(null);

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          preSurveyInfo: preSurveyInfo as PreSurveyInfo,
          responses,
        }),
      });

      const data: AnalyzeSuccessResponse | AnalyzeErrorResponse =
        await response.json();

      if (data.success) {
        // 성공: 결과 저장 및 페이지 이동
        setAnalysisResult(data.data);
        setIsAnalyzing(false);
        router.push("/result");
      } else {
        // 실패: 에러 표시
        throw new Error(data.error);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "분석 중 오류가 발생했습니다.";
      setError(errorMessage);
      setAnalysisError(errorMessage);
      setIsAnalyzing(false);
    }
  };

  // 컴포넌트 마운트 시 API 호출
  useEffect(() => {
    // 이미 호출했으면 중복 호출 방지
    if (apiCalledRef.current) return;
    apiCalledRef.current = true;

    analyzeWithAI();
  }, []);

  // 단계 메시지 자동 진행 (시각적 효과)
  useEffect(() => {
    // 에러가 있으면 진행 중지
    if (error) return;

    // 마지막 단계에 도달하면 멈춤 (API 완료 대기)
    if (stepIndex >= analyzingSteps.length - 1) return;

    // 다음 단계로 자동 이동 (2초마다 - API 호출 시간 고려)
    const timer = setTimeout(() => {
      setStepIndex(stepIndex + 1);
    }, 2000);

    return () => clearTimeout(timer);
  }, [stepIndex, error]);

  // 다시 시도 버튼 핸들러
  const handleRetry = () => {
    setError(null);
    setStepIndex(0);
    apiCalledRef.current = false;
    analyzeWithAI();
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 헤더 */}
      <header className="border-b border-border">
        <nav className="max-w-3xl mx-auto px-6 h-16 flex items-center">
          <Link href="/" className="text-xl font-bold text-foreground">
            넥스트잡
          </Link>
        </nav>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          {error ? (
            // 에러 상태
            <>
              <div className="mb-8">
                <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-red-100 rounded-full">
                  <span className="text-4xl">😥</span>
                </div>
              </div>
              <h2 className="text-xl font-bold text-foreground mb-3">
                분석 중 문제가 발생했어요
              </h2>
              <p className="text-text-secondary mb-4">{error}</p>
              <div className="flex flex-col gap-3 items-center">
                <Button onClick={handleRetry} className="w-40">
                  다시 시도하기
                </Button>
                <Link href="/survey">
                  <Button variant="outline" className="w-40">
                    설문으로 돌아가기
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            // 로딩 상태
            <>
              <div className="mb-8">
                <div className="w-20 h-20 mx-auto mb-6 relative">
                  {/* 회전하는 원 */}
                  <div className="absolute inset-0 border-4 border-primary-light rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
                  {/* 중앙 아이콘 */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl">🤖</span>
                  </div>
                </div>
              </div>

              {/* 메시지 */}
              <h2 className="text-xl font-bold text-foreground mb-3">
                AI가 분석 중이에요
              </h2>
              <p className="text-text-secondary mb-8">{currentStep.message}</p>

              {/* 진행률 바 */}
              <div className="max-w-xs mx-auto">
                <Progress value={currentStep.progress} className="h-2" />
                <p className="text-sm text-text-tertiary mt-2">
                  {currentStep.progress}%
                </p>
              </div>
            </>
          )}
        </div>
      </main>

      {/* 하단 안내 */}
      <footer className="py-6 px-6">
        <p className="text-center text-sm text-text-tertiary">
          {error
            ? "문제가 지속되면 나중에 다시 시도해주세요."
            : "잠시만 기다려주세요. 곧 결과를 확인할 수 있어요."}
        </p>
      </footer>
    </div>
  );
}
