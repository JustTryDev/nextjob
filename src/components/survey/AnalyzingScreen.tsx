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
 *
 * 개선된 진행률 시스템:
 * - 10단계로 세분화하여 더 자연스러운 진행
 * - 각 단계별 duration으로 실제 API 속도와 유사하게 조정
 * - 팁/재미있는 사실 표시로 대기 시간 활용
 */

// 분석 단계별 메시지 (10단계)
// duration: 해당 단계에서 머무는 시간 (밀리초)
// 마지막 단계(95%)는 duration이 0이어서 API 완료까지 대기
const analyzingSteps = [
  { message: "설문 응답을 수집하고 있어요...", progress: 10, duration: 1500 },
  { message: "성향 데이터를 정리하고 있어요...", progress: 20, duration: 1500 },
  { message: "Holland 직업 흥미 유형을 분석해요...", progress: 30, duration: 2000 },
  { message: "Big Five 성격 특성을 파악해요...", progress: 40, duration: 2000 },
  { message: "AI 시대 적응력을 측정해요...", progress: 50, duration: 1500 },
  { message: "나에게 맞는 직업을 탐색해요...", progress: 60, duration: 2000 },
  { message: "AI 대체 가능성을 계산해요...", progress: 70, duration: 2000 },
  { message: "맞춤 커리어 로드맵을 설계해요...", progress: 80, duration: 2000 },
  { message: "최종 결과를 정리하고 있어요...", progress: 90, duration: 1500 },
  { message: "거의 다 됐어요! 조금만 기다려요...", progress: 95, duration: 0 },
];

// 재미있는 사실/팁 (랜덤으로 표시)
// 비유: 대기실에서 보는 잡지처럼, 기다리는 동안 유용한 정보 제공
const funFacts = [
  "💡 UX 디자이너는 AI 대체율이 25% 미만이에요!",
  "💡 프로덕트 매니저는 가장 빠르게 성장하는 직업 중 하나예요!",
  "💡 한국 IT 개발자 평균 연봉은 5,500만원이에요!",
  "💡 데이터 분석가는 2025년 가장 수요가 높은 직업 중 하나예요!",
  "💡 AI와 협업하는 능력이 미래 핵심 역량이 될 거예요!",
  "💡 콘텐츠 크리에이터는 AI 도구로 생산성이 3배 높아져요!",
  "💡 사이버 보안 전문가 수요는 매년 30% 이상 증가해요!",
  "💡 원격 근무가 가능한 직업이 점점 늘어나고 있어요!",
];

export default function AnalyzingScreen() {
  // 현재 단계 인덱스
  const [stepIndex, setStepIndex] = useState(0);
  // 에러 상태
  const [error, setError] = useState<string | null>(null);
  // API 호출 여부 추적
  const apiCalledRef = useRef(false);
  // 현재 표시할 팁 인덱스
  const [tipIndex, setTipIndex] = useState(() =>
    Math.floor(Math.random() * funFacts.length)
  );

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

  /**
   * 단계 메시지 자동 진행 (시각적 효과)
   *
   * 비유: 엘리베이터의 층 표시처럼, 현재 진행 상황을 보여줍니다.
   * 각 단계마다 설정된 duration만큼 머문 후 다음 단계로 이동합니다.
   *
   * 왜 duration이 각각 다른가요?
   * - 실제 AI 분석 과정과 유사한 느낌을 주기 위해
   * - 복잡한 분석 단계(Holland, Big Five)는 더 오래 걸리는 것처럼 표시
   */
  useEffect(() => {
    // 에러가 있으면 진행 중지
    if (error) return;

    // 마지막 단계에 도달하면 멈춤 (API 완료 대기)
    if (stepIndex >= analyzingSteps.length - 1) return;

    // 현재 단계의 duration 가져오기
    const currentDuration = analyzingSteps[stepIndex].duration;

    // duration이 0이면 자동 진행하지 않음 (API 완료 대기)
    if (currentDuration === 0) return;

    // 다음 단계로 자동 이동 (각 단계별 duration 적용)
    const timer = setTimeout(() => {
      setStepIndex(stepIndex + 1);
    }, currentDuration);

    return () => clearTimeout(timer);
  }, [stepIndex, error]);

  /**
   * 팁 자동 변경 (5초마다)
   *
   * 비유: 대기실 TV 광고처럼, 유용한 정보를 순환 표시합니다.
   */
  useEffect(() => {
    // 에러가 있으면 팁 변경 중지
    if (error) return;

    const tipTimer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % funFacts.length);
    }, 5000);

    return () => clearInterval(tipTimer);
  }, [error]);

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

              {/* 팁 표시 영역 */}
              <div className="mt-8 p-4 bg-primary-light/30 rounded-lg max-w-sm mx-auto">
                <p className="text-sm text-text-secondary transition-opacity duration-300">
                  {funFacts[tipIndex]}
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
