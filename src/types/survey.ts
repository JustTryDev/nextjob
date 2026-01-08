/**
 * 설문 관련 타입 정의
 *
 * 비유: '설계도'와 같아요.
 * 집을 짓기 전에 설계도를 그리듯이,
 * 코드를 작성하기 전에 데이터의 모양을 정의합니다.
 */

// MBTI 타입 (16가지)
export type MBTIType =
  | "INTJ" | "INTP" | "ENTJ" | "ENTP"
  | "INFJ" | "INFP" | "ENFJ" | "ENFP"
  | "ISTJ" | "ISFJ" | "ESTJ" | "ESFJ"
  | "ISTP" | "ISFP" | "ESTP" | "ESFP";

// 혈액형 타입
export type BloodType = "A" | "B" | "O" | "AB";

// 현재 상태 타입
export type CurrentStatus =
  | "student"      // 학생
  | "jobSeeker"    // 취준생
  | "employed"     // 직장인
  | "unemployed"   // 구직중
  | "other";       // 기타

// 나이대 타입
export type AgeGroup =
  | "teen"         // 10대
  | "20s"          // 20대
  | "30s"          // 30대
  | "40s"          // 40대
  | "50plus";      // 50대 이상

// 사전 정보 (설문 시작 전 수집)
export interface PreSurveyInfo {
  mbti?: MBTIType;
  bloodType?: BloodType;
  ageGroup: AgeGroup;
  currentStatus: CurrentStatus;
  currentJob?: string;        // 현재 직업 (직장인인 경우)
  major?: string;             // 전공 (학생인 경우)
}

// 설문 질문 타입
export interface SurveyQuestion {
  id: number;
  question: string;           // 질문 내용
  category: SurveyCategory;   // 질문 카테고리
  options: SurveyOption[];    // 선택지
}

// 설문 카테고리
// 비유: 시험 과목처럼, 각 카테고리는 다른 측면을 측정합니다
export type SurveyCategory =
  // 기존 카테고리 (핵심 성향)
  | "personality"    // 성격/성향
  | "workStyle"      // 업무 스타일
  | "techAffinity"   // 기술 친화도
  | "aiAdaptability" // AI 적응력
  | "creativity"     // 창의성
  // Holland RIASEC (직업 흥미 유형)
  // 비유: 6가지 색깔로 사람을 분류하는 것
  | "hollandR"       // 현실형 (Realistic) - 도구, 기계 다루기
  | "hollandI"       // 탐구형 (Investigative) - 연구, 분석
  | "hollandA"       // 예술형 (Artistic) - 창작, 표현
  | "hollandS"       // 사회형 (Social) - 가르치기, 돕기
  | "hollandE"       // 진취형 (Enterprising) - 리더십, 설득
  | "hollandC"       // 관습형 (Conventional) - 정리, 기록
  // Big Five (성격 5요인)
  // 비유: 성격의 "기본 재료" 5가지
  | "bigFiveO"       // 개방성 (Openness) - 호기심, 창의성
  | "bigFiveC"       // 성실성 (Conscientiousness) - 계획성, 꼼꼼함
  | "bigFiveE"       // 외향성 (Extraversion) - 사교성, 활발함
  | "bigFiveA"       // 친화성 (Agreeableness) - 협조성, 공감
  | "bigFiveN"       // 신경성 (Neuroticism) - 감정 민감도
  // AI 시대 심화
  | "aiAdvanced";    // AI 시대 심화 역량

// 설문 선택지
export interface SurveyOption {
  value: number;     // 점수 (1~5)
  label: string;     // 선택지 텍스트
}

// 설문 응답
export interface SurveyResponse {
  questionId: number;
  answer: number;    // 선택한 값 (1~5)
}

// 전체 설문 데이터
export interface SurveyData {
  preSurvey: PreSurveyInfo;
  responses: SurveyResponse[];
  completedAt: Date;
}

// 추천 직업 타입
export interface RecommendedJob {
  rank: number;                 // 순위 (1~10)
  title: string;                // 직업명
  jobType: "traditional" | "emerging"; // 직업 분류 (대중적/신규)
  description: string;          // 직업 설명
  matchReason: string;          // 추천 이유
  skills: string[];             // 필요 스킬
  salaryRange: {
    entry: string;              // 초급
    mid: string;                // 중급
    senior: string;             // 고급
  };
  difficulty: "easy" | "medium" | "hard"; // 진입 난이도
  growthOutlook: "rising" | "stable" | "declining"; // 성장 전망
  aiReplacementRisk: number;    // AI 대체 위험도 (0~100%)
}

// 로드맵 단계
// 비유: 지하철 노선도의 각 역처럼, 목표까지의 정거장을 표시
// 8단계 로드맵: 마인드셋 → 기초학습 → 도구 → 심화 → 실습 → 포트폴리오 → 네트워킹 → 취업
export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  duration: string;             // 예상 소요 기간
  skills: string[];             // 이 단계에서 배울 스킬들
  resources: Resource[];        // 추천 학습 자원
  milestoneType: "mindset" | "learning" | "tools" | "advanced" | "practice" | "portfolio" | "networking" | "job"; // 8단계 마일스톤 유형
}

// 학습 자원
export interface Resource {
  type: "course" | "book" | "certificate" | "portfolio";
  title: string;
  url?: string;
  isFree: boolean;
  estimatedCost?: string;
}

// AI 대체 분석 결과
export interface AIReplacementAnalysis {
  overallRisk: number;          // 전체 대체 위험도 (0~100%)
  replacableTasks: string[];    // AI가 대체할 수 있는 업무
  humanOnlyTasks: string[];     // 인간만 할 수 있는 업무
  survivalStrategies: string[]; // 생존 전략
  collaborationTips: string[];  // AI 협업 방법
}

// 최종 결과
export interface SurveyResult {
  surveyData: SurveyData;
  recommendedJobs: RecommendedJob[];
  selectedJob?: RecommendedJob;
  roadmap?: RoadmapStep[];
  aiAnalysis?: AIReplacementAnalysis;
}

// ============================================
// 확장된 타입들 (결과 페이지 개선용)
// ============================================

/**
 * 추가 직업 타입
 * 비유: TOP 5 외에 "더 알아보면 좋은 직업들" 리스트
 * - 숨은 보석: AI 대체 위험이 낮은 직업
 * - 주의 필요: AI 대체 위험이 높지만 관심 있다면 전략 제시
 */
export interface AdditionalJob {
  title: string;
  description: string;
  aiReplacementRisk: number;      // 0~100%
  riskLevel: "safe" | "moderate" | "high";  // AI 대체 위험 수준
  reason: string;                 // 왜 이 위험 수준인지 설명
  category: string;               // 직업 카테고리 (IT, 의료, 금융 등)
  survivalStrategy?: string;      // 위험한 직업일 경우 생존 전략
}

/**
 * 커리어 로드맵
 * 비유: 지하철 노선도 전체 - 시작역부터 종착역까지
 */
export interface CareerRoadmap {
  jobTitle: string;               // 목표 직업
  totalDuration: string;          // 총 예상 기간 (예: "1년 6개월")
  currentUserStatus: CurrentStatus; // 사용자의 현재 상태
  phases: RoadmapStep[];          // 단계별 로드맵
}

/**
 * 확장된 결과 타입
 * 비유: 기본 성적표에 세부 분석 리포트가 추가된 버전
 */
export interface ExtendedSurveyResult extends SurveyResult {
  additionalJobs: {
    safeJobs: AdditionalJob[];    // 숨은 보석 (AI 대체 위험 낮음)
    riskyJobs: AdditionalJob[];   // 주의 필요 (AI 대체 위험 높음)
  };
  careerRoadmaps: CareerRoadmap[]; // 각 추천 직업별 로드맵
}

// ============================================
// Phase 2 확장 타입들 (UX 개선용)
// ============================================

/**
 * 직업 카테고리 (8개)
 * 비유: 서점의 서가 분류처럼, 직업을 8가지 영역으로 나눕니다
 */
export type JobCategory =
  | "IT/개발"         // 소프트웨어, 데이터, 보안
  | "디자인/창작"     // 디자인, 영상, 콘텐츠
  | "의료/복지"       // 의료, 간호, 복지
  | "교육"           // 교사, 강사, 코칭
  | "비즈니스"       // 경영, 마케팅, 영업
  | "서비스"         // 요식, 관광, 고객 서비스
  | "전문직"         // 법률, 회계, 컨설팅
  | "제조/기술";     // 제조, 엔지니어링, 기술직

/**
 * 카테고리별 직업
 * 비유: 서가에 꽂힌 책처럼, 각 카테고리에 속한 직업들
 */
export interface CategoryJob {
  title: string;
  description: string;
  aiReplacementRisk: number;        // 0~100%
  riskLevel: "safe" | "moderate" | "high";
  category: JobCategory;
  matchScore?: number;               // 사용자 적합도 점수 (0~100%)
  matchReason?: string;              // 적합도 이유
  survivalStrategy?: string;         // 생존 전략 (위험도 높은 경우)
  requiredHolland: string[];         // 필요한 Holland 유형 (R, I, A, S, E, C)
  requiredBigFive: {                 // 필요한 Big Five 특성
    O?: number;  // 개방성 (1-5)
    C?: number;  // 성실성 (1-5)
    E?: number;  // 외향성 (1-5)
    A?: number;  // 친화성 (1-5)
    N?: number;  // 신경성 (1-5, 낮을수록 안정적)
  };
}

/**
 * 카테고리별 직업 그룹
 */
export interface JobsByCategory {
  category: JobCategory;
  categoryMatchScore: number;        // 해당 카테고리 적합도 (0~100%)
  description: string;               // 카테고리 설명
  jobs: CategoryJob[];
}

/**
 * 상세 로드맵 단계 (8단계)
 * 비유: 여행 계획서처럼 각 단계를 상세하게 설명합니다
 *
 * 8단계 구조:
 * 1. 마인드셋    - 해당 직업 이해, 자기분석
 * 2. 기초 학습   - 핵심 개념, 용어 습득
 * 3. 도구 학습   - 필수 툴/기술 익히기
 * 4. 심화 학습   - 이론 심화, 전문 지식
 * 5. 실습/프로젝트 - 실전 연습, 토이 프로젝트
 * 6. 포트폴리오  - 작품 정리, 사례 구축
 * 7. 네트워킹    - 커뮤니티 참여, 멘토 찾기
 * 8. 취업/이직   - 이력서, 면접, 협상
 */
export interface DetailedRoadmapStep {
  step: number;
  title: string;
  description: string;
  duration: string;
  weeklyHours: number;               // 주당 학습 시간

  // 강화된 스킬 정보
  skills: {
    name: string;
    importance: "필수" | "권장" | "선택";
  }[];

  // 강화된 리소스 정보
  resources: DetailedResource[];

  // 전문가 팁
  proTips: string[];

  // 체크포인트 (중간 목표)
  checkpoints: string[];

  // 다음 단계 진입 조건
  prerequisites: string[];

  // 예상 비용 합계
  estimatedTotalCost: string;

  // 실패 위험 요소
  commonMistakes: string[];

  // 마일스톤 유형
  milestoneType: "mindset" | "learning" | "tools" | "advanced" | "practice" | "portfolio" | "networking" | "job";
}

/**
 * 상세 리소스
 */
export interface DetailedResource {
  type: "course" | "book" | "certificate" | "project" | "community" | "tool";
  title: string;
  provider?: string;               // 제공처 (Udemy, Coursera 등)
  url?: string;
  isFree: boolean;
  estimatedCost?: string;
  estimatedTime?: string;          // 예상 소요 시간
  difficulty: "beginner" | "intermediate" | "advanced";
  rating?: number;                 // 평점 (5점 만점)
}

/**
 * 상세 커리어 로드맵 (8단계)
 */
export interface DetailedCareerRoadmap {
  jobTitle: string;
  totalDuration: string;
  totalEstimatedCost: string;       // 총 예상 비용
  weeklyCommitment: string;         // 주당 권장 학습 시간
  phases: DetailedRoadmapStep[];    // 8단계 로드맵
}

// ============================================
// Phase 3: AI API 연동 타입
// ============================================

/**
 * 사용자 프로필 분석 결과
 *
 * 비유: '나의 성향 요약 카드'와 같아요.
 * 직업 추천 전에 "당신은 이런 사람입니다"를 먼저 보여줍니다.
 * 이를 통해 사용자가 자기 자신을 이해하고,
 * 비슷한 성향에 어울리는 직업을 스스로 찾을 수 있도록 도와줍니다.
 */
export interface UserProfile {
  // 핵심 성향 요약 (2-3문장)
  summary: string;

  // 강점 3가지
  strengths: {
    title: string;
    description: string;
  }[];

  // 성장 포인트 2가지
  growthAreas: {
    title: string;
    description: string;
  }[];

  // Holland 유형 해석 (상위 2개)
  hollandType: {
    primary: string;      // 예: "탐구형(I)"
    secondary: string;    // 예: "예술형(A)"
    interpretation: string; // 유형 해석 (1-2문장)
  };

  // Big Five 특징 (1문장)
  personalityHighlight: string;

  // AI 시대 적응력 점수 (0-100)
  aiReadinessScore: number;
  aiReadinessComment: string;
}

/**
 * AI 분석 결과 (API 응답)
 *
 * 비유: 'AI 상담사의 종합 보고서'와 같아요.
 * 설문 응답을 분석하여 맞춤 직업 추천과 로드맵을 제공합니다.
 */
export interface AnalysisResult {
  userProfile: UserProfile;               // 사용자 성향 분석 (새로 추가)
  recommendedJobs: RecommendedJob[];      // TOP 10 추천 직업
  jobsByCategory: JobsByCategory[];       // 4개 카테고리별 직업
  aiAnalysis: AIReplacementAnalysis;      // AI 대체 분석
  roadmaps: CareerRoadmap[];              // 커리어 로드맵
}

/**
 * API 요청 타입
 */
export interface AnalyzeRequest {
  preSurveyInfo: PreSurveyInfo;
  responses: SurveyResponse[];
}

/**
 * API 응답 타입 (성공)
 */
export interface AnalyzeSuccessResponse {
  success: true;
  data: AnalysisResult;
}

/**
 * API 응답 타입 (실패)
 */
export interface AnalyzeErrorResponse {
  success: false;
  error: string;
}
