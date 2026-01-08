import { SurveyQuestion } from "@/types/survey";

/**
 * 설문 질문 데이터 (24문항)
 *
 * 비유: '종합 건강검진'과 같아요.
 * 여러 과에서 각각 다른 부분을 검사하듯이,
 * 다양한 이론을 기반으로 사용자의 성향을 다각도로 분석합니다.
 *
 * 이론적 기반:
 * 1. 기존 핵심 문항 (8개): 성격, 업무스타일, 기술친화도 등
 * 2. Holland RIASEC (6개): 직업 흥미 유형 이론
 * 3. Big Five (5개): 성격 5요인 모델
 * 4. AI 시대 특화 (5개): AI 시대 적응력 심화
 */

export const surveyQuestions: SurveyQuestion[] = [
  // ============================================
  // 파트 1: 핵심 성향 문항 (8문항)
  // ============================================

  // 성격/성향 (personality)
  {
    id: 1,
    question: "혼자 일하는 것과 팀으로 일하는 것 중 어떤 것을 더 선호하시나요?",
    category: "personality",
    options: [
      { value: 1, label: "혼자 일하는 것이 훨씬 편해요" },
      { value: 2, label: "혼자 일하는 것을 약간 더 선호해요" },
      { value: 3, label: "상황에 따라 달라요" },
      { value: 4, label: "팀으로 일하는 것을 약간 더 선호해요" },
      { value: 5, label: "팀으로 일할 때 가장 잘 해요" },
    ],
  },
  {
    id: 2,
    question: "결정을 내릴 때 주로 어떤 방식을 사용하시나요?",
    category: "personality",
    options: [
      { value: 1, label: "논리와 데이터를 기반으로 해요" },
      { value: 2, label: "논리적 분석을 더 중시해요" },
      { value: 3, label: "논리와 직관을 함께 사용해요" },
      { value: 4, label: "감과 직관을 더 믿어요" },
      { value: 5, label: "주로 직감을 따라요" },
    ],
  },

  // 업무 스타일 (workStyle)
  {
    id: 3,
    question: "업무 환경에서 어떤 것을 더 선호하시나요?",
    category: "workStyle",
    options: [
      { value: 1, label: "정해진 루틴과 안정적인 업무" },
      { value: 2, label: "대체로 안정적인 것을 선호해요" },
      { value: 3, label: "적당한 변화가 있으면 좋아요" },
      { value: 4, label: "새로운 도전을 즐겨요" },
      { value: 5, label: "매번 다른 업무가 좋아요" },
    ],
  },
  {
    id: 4,
    question: "문제가 생겼을 때 어떻게 접근하시나요?",
    category: "workStyle",
    options: [
      { value: 1, label: "검증된 방법을 따라요" },
      { value: 2, label: "기존 방식을 참고해요" },
      { value: 3, label: "상황에 맞게 판단해요" },
      { value: 4, label: "새로운 방법을 시도해봐요" },
      { value: 5, label: "창의적인 해결책을 찾아요" },
    ],
  },

  // 기술 친화도 (techAffinity)
  {
    id: 5,
    question: "새로운 기술이나 도구를 배우는 것에 대해 어떻게 느끼시나요?",
    category: "techAffinity",
    options: [
      { value: 1, label: "부담스럽고 어려워요" },
      { value: 2, label: "필요하면 배우지만 적극적이진 않아요" },
      { value: 3, label: "필요에 따라 배워요" },
      { value: 4, label: "새로운 것을 배우는 게 재미있어요" },
      { value: 5, label: "항상 최신 기술을 찾아 배워요" },
    ],
  },

  // AI 적응력 (aiAdaptability)
  {
    id: 6,
    question: "ChatGPT 같은 AI 도구를 사용해본 경험이 있으신가요?",
    category: "aiAdaptability",
    options: [
      { value: 1, label: "전혀 사용해본 적 없어요" },
      { value: 2, label: "들어는 봤지만 사용 안 해봤어요" },
      { value: 3, label: "몇 번 사용해봤어요" },
      { value: 4, label: "자주 사용해요" },
      { value: 5, label: "업무에 적극 활용하고 있어요" },
    ],
  },
  {
    id: 7,
    question: "AI가 업무에 활용되는 것에 대해 어떻게 생각하시나요?",
    category: "aiAdaptability",
    options: [
      { value: 1, label: "불안하고 걱정돼요" },
      { value: 2, label: "약간 걱정이 있어요" },
      { value: 3, label: "양면이 있다고 생각해요" },
      { value: 4, label: "긍정적으로 봐요" },
      { value: 5, label: "적극적으로 활용해야 한다고 생각해요" },
    ],
  },

  // 창의성 (creativity)
  {
    id: 8,
    question: "아이디어를 떠올리거나 창작 활동을 하는 것을 좋아하시나요?",
    category: "creativity",
    options: [
      { value: 1, label: "그런 활동은 잘 안 맞아요" },
      { value: 2, label: "가끔은 해요" },
      { value: 3, label: "싫지 않아요" },
      { value: 4, label: "꽤 좋아해요" },
      { value: 5, label: "정말 좋아해요" },
    ],
  },

  // ============================================
  // 파트 2: Holland RIASEC 문항 (6문항)
  // 직업 흥미 유형을 파악하는 질문들
  // ============================================

  // 현실형 (Realistic) - 도구, 기계, 손으로 하는 작업
  {
    id: 9,
    question: "물건을 직접 손으로 만들거나 조립하는 활동을 얼마나 좋아하시나요?",
    category: "hollandR",
    options: [
      { value: 1, label: "전혀 관심 없어요" },
      { value: 2, label: "별로 좋아하지 않아요" },
      { value: 3, label: "보통이에요" },
      { value: 4, label: "꽤 좋아해요" },
      { value: 5, label: "매우 좋아해요" },
    ],
  },

  // 탐구형 (Investigative) - 연구, 분석, 학습
  {
    id: 10,
    question: "복잡한 문제를 분석하고 원인을 파악하는 것에 흥미가 있으신가요?",
    category: "hollandI",
    options: [
      { value: 1, label: "전혀 관심 없어요" },
      { value: 2, label: "별로 흥미 없어요" },
      { value: 3, label: "보통이에요" },
      { value: 4, label: "흥미로워요" },
      { value: 5, label: "매우 흥미로워요" },
    ],
  },

  // 예술형 (Artistic) - 창작, 표현, 미적 감각
  {
    id: 11,
    question: "예술적 활동(그림, 음악, 글쓰기, 디자인 등)에 관심이 있으신가요?",
    category: "hollandA",
    options: [
      { value: 1, label: "전혀 관심 없어요" },
      { value: 2, label: "별로 관심 없어요" },
      { value: 3, label: "보통이에요" },
      { value: 4, label: "관심 있어요" },
      { value: 5, label: "매우 관심 있어요" },
    ],
  },

  // 사회형 (Social) - 가르치기, 돕기, 상담
  {
    id: 12,
    question: "다른 사람을 가르치거나 도와주는 활동을 얼마나 좋아하시나요?",
    category: "hollandS",
    options: [
      { value: 1, label: "별로 좋아하지 않아요" },
      { value: 2, label: "가끔은 괜찮아요" },
      { value: 3, label: "보통이에요" },
      { value: 4, label: "좋아해요" },
      { value: 5, label: "매우 좋아해요" },
    ],
  },

  // 진취형 (Enterprising) - 리더십, 설득, 영향력
  {
    id: 13,
    question: "프로젝트를 이끌거나 사람들을 설득하는 역할을 맡는 것을 좋아하시나요?",
    category: "hollandE",
    options: [
      { value: 1, label: "전혀 좋아하지 않아요" },
      { value: 2, label: "별로 좋아하지 않아요" },
      { value: 3, label: "상황에 따라 달라요" },
      { value: 4, label: "좋아하는 편이에요" },
      { value: 5, label: "매우 좋아해요" },
    ],
  },

  // 관습형 (Conventional) - 정리, 기록, 규칙
  {
    id: 14,
    question: "데이터를 정리하거나 체계적으로 기록하는 작업을 좋아하시나요?",
    category: "hollandC",
    options: [
      { value: 1, label: "전혀 좋아하지 않아요" },
      { value: 2, label: "별로 좋아하지 않아요" },
      { value: 3, label: "보통이에요" },
      { value: 4, label: "좋아하는 편이에요" },
      { value: 5, label: "매우 좋아해요" },
    ],
  },

  // ============================================
  // 파트 3: Big Five 성격 특성 문항 (5문항)
  // 성격의 5가지 핵심 특성을 파악하는 질문들
  // ============================================

  // 개방성 (Openness) - 호기심, 상상력, 새로운 경험
  {
    id: 15,
    question: "새로운 아이디어나 다양한 관점에 대해 열린 마음을 가지고 있나요?",
    category: "bigFiveO",
    options: [
      { value: 1, label: "익숙한 것이 더 편해요" },
      { value: 2, label: "새로운 것에 약간 조심스러워요" },
      { value: 3, label: "상황에 따라 달라요" },
      { value: 4, label: "새로운 것에 열려있어요" },
      { value: 5, label: "항상 새로운 것을 찾아요" },
    ],
  },

  // 성실성 (Conscientiousness) - 계획성, 책임감, 조직력
  {
    id: 16,
    question: "일을 시작하기 전에 계획을 세우고 체계적으로 진행하시나요?",
    category: "bigFiveC",
    options: [
      { value: 1, label: "즉흥적으로 하는 편이에요" },
      { value: 2, label: "대략적으로만 생각해요" },
      { value: 3, label: "필요할 때 계획을 세워요" },
      { value: 4, label: "대체로 계획을 세워요" },
      { value: 5, label: "항상 철저하게 계획해요" },
    ],
  },

  // 외향성 (Extraversion) - 사교성, 에너지, 긍정성
  {
    id: 17,
    question: "사람들과 어울릴 때 에너지를 얻으시나요, 소모하시나요?",
    category: "bigFiveE",
    options: [
      { value: 1, label: "에너지가 많이 소모돼요" },
      { value: 2, label: "약간 지치는 편이에요" },
      { value: 3, label: "상황에 따라 달라요" },
      { value: 4, label: "에너지를 얻는 편이에요" },
      { value: 5, label: "사람들과 있을 때 가장 활력이 넘쳐요" },
    ],
  },

  // 친화성 (Agreeableness) - 협조성, 신뢰, 공감
  {
    id: 18,
    question: "다른 사람의 감정이나 상황에 공감하는 편인가요?",
    category: "bigFiveA",
    options: [
      { value: 1, label: "공감하기 어려워요" },
      { value: 2, label: "가끔 공감해요" },
      { value: 3, label: "보통이에요" },
      { value: 4, label: "공감을 잘 하는 편이에요" },
      { value: 5, label: "감정을 깊이 공감해요" },
    ],
  },

  // 신경성 (Neuroticism) - 정서적 안정성, 스트레스 대처
  {
    id: 19,
    question: "스트레스 상황에서 감정을 잘 조절하시나요?",
    category: "bigFiveN",
    options: [
      { value: 5, label: "매우 예민해지고 힘들어요" }, // 역채점: 높을수록 신경성 높음
      { value: 4, label: "꽤 영향을 받아요" },
      { value: 3, label: "보통이에요" },
      { value: 2, label: "대체로 잘 조절해요" },
      { value: 1, label: "매우 침착하게 대처해요" },
    ],
  },

  // ============================================
  // 파트 4: AI 시대 심화 문항 (5문항)
  // AI 시대에 필요한 역량과 태도를 파악하는 질문들
  // ============================================

  {
    id: 20,
    question: "정해진 답이 없는 문제를 해결하는 것에 대해 어떻게 느끼시나요?",
    category: "aiAdvanced",
    options: [
      { value: 1, label: "매우 불편하고 어려워요" },
      { value: 2, label: "약간 어려워요" },
      { value: 3, label: "도전적이지만 해볼 만해요" },
      { value: 4, label: "흥미롭게 느껴져요" },
      { value: 5, label: "그런 상황을 즐겨요" },
    ],
  },
  {
    id: 21,
    question: "인간 관계나 소통이 중요한 업무를 선호하시나요?",
    category: "aiAdvanced",
    options: [
      { value: 1, label: "가능하면 피하고 싶어요" },
      { value: 2, label: "별로 선호하지 않아요" },
      { value: 3, label: "괜찮아요" },
      { value: 4, label: "선호하는 편이에요" },
      { value: 5, label: "매우 선호해요" },
    ],
  },
  {
    id: 22,
    question: "새로운 스킬이나 지식을 지속적으로 배우는 것에 대해 어떻게 생각하시나요?",
    category: "aiAdvanced",
    options: [
      { value: 1, label: "부담스럽고 힘들어요" },
      { value: 2, label: "필요하면 하지만 좋아하진 않아요" },
      { value: 3, label: "괜찮아요" },
      { value: 4, label: "배우는 것을 좋아해요" },
      { value: 5, label: "평생 학습이 즐거워요" },
    ],
  },
  {
    id: 23,
    question: "불확실한 상황에서 결정을 내려야 할 때 어떻게 하시나요?",
    category: "aiAdvanced",
    options: [
      { value: 1, label: "매우 어렵고 스트레스 받아요" },
      { value: 2, label: "불안하지만 결정해요" },
      { value: 3, label: "어느 정도 감수해요" },
      { value: 4, label: "잘 대처하는 편이에요" },
      { value: 5, label: "불확실성을 기회로 봐요" },
    ],
  },
  {
    id: 24,
    question: "AI 도구를 활용해서 업무 효율을 높이는 것에 관심이 있으신가요?",
    category: "aiAdvanced",
    options: [
      { value: 1, label: "관심 없어요" },
      { value: 2, label: "약간 관심 있어요" },
      { value: 3, label: "보통이에요" },
      { value: 4, label: "관심 있어요" },
      { value: 5, label: "매우 관심 있고 활용하고 싶어요" },
    ],
  },
];

// ============================================
// 사전 설문 옵션들
// ============================================

// MBTI 옵션
export const mbtiOptions = [
  "INTJ", "INTP", "ENTJ", "ENTP",
  "INFJ", "INFP", "ENFJ", "ENFP",
  "ISTJ", "ISFJ", "ESTJ", "ESFJ",
  "ISTP", "ISFP", "ESTP", "ESFP",
] as const;

// 혈액형 옵션
export const bloodTypeOptions = [
  { value: "A", label: "A형" },
  { value: "B", label: "B형" },
  { value: "O", label: "O형" },
  { value: "AB", label: "AB형" },
] as const;

// 나이대 옵션
export const ageGroupOptions = [
  { value: "teen", label: "10대" },
  { value: "20s", label: "20대" },
  { value: "30s", label: "30대" },
  { value: "40s", label: "40대" },
  { value: "50plus", label: "50대 이상" },
] as const;

// 현재 상태 옵션
export const currentStatusOptions = [
  { value: "student", label: "학생" },
  { value: "jobSeeker", label: "취준생" },
  { value: "employed", label: "직장인" },
  { value: "unemployed", label: "구직중" },
  { value: "other", label: "기타" },
] as const;

// ============================================
// 카테고리 정보 (UI에서 진행률 표시용)
// ============================================

export const categoryInfo = {
  // 기존 카테고리
  personality: { name: "성격/성향", color: "#3182F6" },
  workStyle: { name: "업무 스타일", color: "#3182F6" },
  techAffinity: { name: "기술 친화도", color: "#3182F6" },
  aiAdaptability: { name: "AI 적응력", color: "#3182F6" },
  creativity: { name: "창의성", color: "#3182F6" },
  // Holland RIASEC
  hollandR: { name: "현실형 (R)", color: "#FF6B6B" },
  hollandI: { name: "탐구형 (I)", color: "#4ECDC4" },
  hollandA: { name: "예술형 (A)", color: "#FFE66D" },
  hollandS: { name: "사회형 (S)", color: "#95E1D3" },
  hollandE: { name: "진취형 (E)", color: "#F38181" },
  hollandC: { name: "관습형 (C)", color: "#AA96DA" },
  // Big Five
  bigFiveO: { name: "개방성", color: "#6C5CE7" },
  bigFiveC: { name: "성실성", color: "#00B894" },
  bigFiveE: { name: "외향성", color: "#FDCB6E" },
  bigFiveA: { name: "친화성", color: "#E17055" },
  bigFiveN: { name: "정서 안정성", color: "#74B9FF" },
  // AI 심화
  aiAdvanced: { name: "AI 시대 역량", color: "#A29BFE" },
} as const;
