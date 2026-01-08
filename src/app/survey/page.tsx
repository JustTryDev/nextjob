"use client";

import { useEffect } from "react";
import { useSurveyStore } from "@/store/surveyStore";
import SurveyIntro from "@/components/survey/SurveyIntro";
import PreSurveyForm from "@/components/survey/PreSurveyForm";
import MainSurvey from "@/components/survey/MainSurvey";
import AnalyzingScreen from "@/components/survey/AnalyzingScreen";

/**
 * 설문 페이지
 *
 * 비유: '안내 데스크'와 같아요.
 * 사용자의 현재 단계에 따라 알맞은 화면을 보여줍니다.
 *
 * "use client"가 뭔가요?
 * - Next.js 15에서 사용하는 지시어입니다
 * - 이 파일이 '브라우저에서 실행되는 코드'라고 알려주는 것
 * - 버튼 클릭, 상태 관리 등 사용자 상호작용이 필요할 때 사용
 */
export default function SurveyPage() {
  // Zustand 스토어에서 현재 단계와 상태 관리 함수 가져오기
  const currentStep = useSurveyStore((state) => state.currentStep);
  const analysisResult = useSurveyStore((state) => state.analysisResult);
  const resetSurvey = useSurveyStore((state) => state.resetSurvey);

  /**
   * 페이지 진입 시 상태 검증 및 초기화
   *
   * 비유: '시험장에 들어가면 이전 답안지를 버리는 것'과 같아요.
   * 이미 분석이 완료된 상태에서 다시 설문 페이지로 왔다면,
   * 처음부터 다시 시작할 수 있도록 상태를 초기화합니다.
   *
   * 이 로직이 없으면?
   * - 홈에서 "무료로 진단받기"를 다시 누르면 설문이 스킵됨
   * - 이전 상태(analyzing, complete)가 그대로 남아있기 때문
   */
  useEffect(() => {
    // 이미 분석 결과가 있거나, 분석 중 상태면 초기화
    if (analysisResult !== null || currentStep === "analyzing") {
      resetSurvey();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 빈 배열: 컴포넌트 마운트 시 1회만 실행 (의도적으로 초기 1회만 실행)

  // 현재 단계에 따라 다른 컴포넌트 표시
  // switch문: 여러 조건 중 하나를 선택하는 문법
  const renderStep = () => {
    switch (currentStep) {
      case "intro":
        // 설문 시작 전 안내 화면
        return <SurveyIntro />;
      case "preSurvey":
        // 사전 정보 입력 (MBTI, 나이 등)
        return <PreSurveyForm />;
      case "mainSurvey":
        // 본 설문 진행
        return <MainSurvey />;
      case "analyzing":
        // AI 분석 중 화면
        return <AnalyzingScreen />;
      default:
        return <SurveyIntro />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderStep()}
    </div>
  );
}
