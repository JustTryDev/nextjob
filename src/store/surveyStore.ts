import { create } from "zustand";
import { PreSurveyInfo, SurveyResponse, AnalysisResult } from "@/types/survey";

/**
 * 설문 상태 관리 스토어 (Zustand)
 *
 * 비유: '메모장'과 같아요.
 * 사용자가 입력한 내용을 임시로 저장해두는 곳입니다.
 * 페이지를 이동해도 데이터가 유지됩니다.
 *
 * Zustand란?
 * - 전역 상태 관리 라이브러리
 * - 여러 컴포넌트에서 같은 데이터를 공유할 수 있게 해줌
 * - 예: 설문 1페이지에서 입력한 내용을 2페이지에서도 볼 수 있음
 */

// 설문 단계 타입
export type SurveyStep = "intro" | "preSurvey" | "mainSurvey" | "analyzing" | "complete";

// 스토어 상태 타입
interface SurveyState {
  // 현재 상태
  currentStep: SurveyStep;
  currentQuestionIndex: number;

  // 사전 정보
  preSurveyInfo: Partial<PreSurveyInfo>;

  // 설문 응답
  responses: SurveyResponse[];

  // AI 분석 결과 (Phase 3 추가)
  analysisResult: AnalysisResult | null;
  isAnalyzing: boolean;
  analysisError: string | null;

  // 액션 (상태를 변경하는 함수들)
  setStep: (step: SurveyStep) => void;
  setQuestionIndex: (index: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  setPreSurveyInfo: (info: Partial<PreSurveyInfo>) => void;
  setResponse: (questionId: number, answer: number) => void;
  getResponse: (questionId: number) => number | undefined;
  resetSurvey: () => void;

  // AI 분석 관련 액션 (Phase 3 추가)
  setAnalysisResult: (result: AnalysisResult) => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  setAnalysisError: (error: string | null) => void;
  clearAnalysisResult: () => void;
}

// 초기 상태
const initialState = {
  currentStep: "intro" as SurveyStep,
  currentQuestionIndex: 0,
  preSurveyInfo: {},
  responses: [],
  // AI 분석 관련 초기 상태
  analysisResult: null as AnalysisResult | null,
  isAnalyzing: false,
  analysisError: null as string | null,
};

// Zustand 스토어 생성
export const useSurveyStore = create<SurveyState>((set, get) => ({
  // 초기 상태
  ...initialState,

  // 단계 설정
  setStep: (step) => set({ currentStep: step }),

  // 질문 인덱스 설정
  setQuestionIndex: (index) => set({ currentQuestionIndex: index }),

  // 다음 질문으로 이동
  nextQuestion: () =>
    set((state) => ({
      currentQuestionIndex: state.currentQuestionIndex + 1,
    })),

  // 이전 질문으로 이동
  prevQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.max(0, state.currentQuestionIndex - 1),
    })),

  // 사전 정보 설정
  setPreSurveyInfo: (info) =>
    set((state) => ({
      preSurveyInfo: { ...state.preSurveyInfo, ...info },
    })),

  // 설문 응답 설정
  setResponse: (questionId, answer) =>
    set((state) => {
      // 기존 응답이 있으면 업데이트, 없으면 추가
      const existingIndex = state.responses.findIndex(
        (r) => r.questionId === questionId
      );

      if (existingIndex >= 0) {
        const newResponses = [...state.responses];
        newResponses[existingIndex] = { questionId, answer };
        return { responses: newResponses };
      }

      return {
        responses: [...state.responses, { questionId, answer }],
      };
    }),

  // 특정 질문의 응답 가져오기
  getResponse: (questionId) => {
    const response = get().responses.find((r) => r.questionId === questionId);
    return response?.answer;
  },

  // 설문 초기화 (모든 상태를 명시적으로 초기화)
  // 비유: '메모장 전체를 깨끗이 지우는 것'
  // 분석 결과도 함께 초기화하여 재설문 시 이전 결과가 남지 않도록 함
  resetSurvey: () =>
    set({
      currentStep: "intro",
      currentQuestionIndex: 0,
      preSurveyInfo: {},
      responses: [],
      // AI 분석 관련 상태도 명시적으로 초기화
      analysisResult: null,
      isAnalyzing: false,
      analysisError: null,
    }),

  // AI 분석 결과 설정
  setAnalysisResult: (result) => set({ analysisResult: result }),

  // 분석 중 상태 설정
  setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),

  // 분석 오류 설정
  setAnalysisError: (error) => set({ analysisError: error }),

  // 분석 결과 초기화
  clearAnalysisResult: () =>
    set({
      analysisResult: null,
      isAnalyzing: false,
      analysisError: null,
    }),
}));
