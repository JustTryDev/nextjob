"use client";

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
  // Zustand 스토어에서 현재 단계 가져오기
  const currentStep = useSurveyStore((state) => state.currentStep);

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
