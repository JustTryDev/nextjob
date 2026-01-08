/**
 * Gemini AI 프롬프트 템플릿
 *
 * 비유: 'AI 상담사에게 주는 상담 요청서'와 같아요.
 * 사용자의 설문 데이터를 정리해서 AI가 분석하기 쉬운 형태로 전달합니다.
 *
 * 왜 이렇게 작성했나요?
 * 1. AI가 정확한 JSON 형식으로 응답하도록 구조화된 프롬프트 사용
 * 2. 설문 카테고리별로 점수를 정리해서 AI가 패턴을 파악하기 쉽게
 * 3. 출력 형식을 명확히 지정해서 파싱 오류 방지
 */

import {
  PreSurveyInfo,
  SurveyResponse,
  SurveyCategory,
} from "@/types/survey";
import { surveyQuestions, categoryInfo } from "@/data/surveyQuestions";

// 카테고리별 응답 점수를 계산하는 함수
function calculateCategoryScores(responses: SurveyResponse[]) {
  const categoryScores: Record<string, number[]> = {};

  responses.forEach((response) => {
    const question = surveyQuestions.find((q) => q.id === response.questionId);
    if (question) {
      const category = question.category;
      if (!categoryScores[category]) {
        categoryScores[category] = [];
      }
      categoryScores[category].push(response.answer);
    }
  });

  // 각 카테고리의 평균 점수 계산
  const averageScores: Record<string, number> = {};
  Object.entries(categoryScores).forEach(([category, scores]) => {
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    averageScores[category] = Math.round(avg * 10) / 10; // 소수점 1자리
  });

  return averageScores;
}

// 현재 상태 한글 변환
function getCurrentStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    student: "학생",
    jobSeeker: "취준생",
    employed: "직장인",
    unemployed: "구직중",
    other: "기타",
  };
  return labels[status] || status;
}

// 나이대 한글 변환
function getAgeGroupLabel(ageGroup: string): string {
  const labels: Record<string, string> = {
    teen: "10대",
    "20s": "20대",
    "30s": "30대",
    "40s": "40대",
    "50plus": "50대 이상",
  };
  return labels[ageGroup] || ageGroup;
}

/**
 * Gemini API에 전송할 프롬프트 생성
 */
export function generateAnalysisPrompt(
  preSurveyInfo: PreSurveyInfo,
  responses: SurveyResponse[]
): string {
  const categoryScores = calculateCategoryScores(responses);

  // Holland RIASEC 점수 추출
  const hollandScores = {
    R: categoryScores["hollandR"] || 0,
    I: categoryScores["hollandI"] || 0,
    A: categoryScores["hollandA"] || 0,
    S: categoryScores["hollandS"] || 0,
    E: categoryScores["hollandE"] || 0,
    C: categoryScores["hollandC"] || 0,
  };

  // Big Five 점수 추출
  const bigFiveScores = {
    O: categoryScores["bigFiveO"] || 0, // 개방성
    C: categoryScores["bigFiveC"] || 0, // 성실성
    E: categoryScores["bigFiveE"] || 0, // 외향성
    A: categoryScores["bigFiveA"] || 0, // 친화성
    N: categoryScores["bigFiveN"] || 0, // 신경성 (낮을수록 안정적)
  };

  // 기타 점수
  const otherScores = {
    personality: categoryScores["personality"] || 0,
    workStyle: categoryScores["workStyle"] || 0,
    techAffinity: categoryScores["techAffinity"] || 0,
    aiAdaptability: categoryScores["aiAdaptability"] || 0,
    creativity: categoryScores["creativity"] || 0,
    aiAdvanced: categoryScores["aiAdvanced"] || 0,
  };

  const prompt = `당신은 AI 시대 커리어 전문 상담사입니다. 사용자의 설문 응답을 분석하여 맞춤 직업을 추천해주세요.

**중요: 모든 직업 추천은 한국 취업 시장 기준입니다.**

## 사용자 정보
- MBTI: ${preSurveyInfo.mbti || "미입력"}
- 혈액형: ${preSurveyInfo.bloodType || "미입력"}
- 나이대: ${getAgeGroupLabel(preSurveyInfo.ageGroup)}
- 현재 상태: ${getCurrentStatusLabel(preSurveyInfo.currentStatus)}
${preSurveyInfo.currentJob ? `- 현재 직업: ${preSurveyInfo.currentJob}` : ""}
${preSurveyInfo.major ? `- 전공: ${preSurveyInfo.major}` : ""}

## 설문 분석 결과 (1-5점 척도)

### Holland RIASEC (직업 흥미 유형)
- R (현실형 - 도구/기계): ${hollandScores.R}점
- I (탐구형 - 분석/연구): ${hollandScores.I}점
- A (예술형 - 창작/표현): ${hollandScores.A}점
- S (사회형 - 가르침/돕기): ${hollandScores.S}점
- E (진취형 - 리더십/설득): ${hollandScores.E}점
- C (관습형 - 정리/기록): ${hollandScores.C}점

### Big Five 성격 특성
- O (개방성): ${bigFiveScores.O}점
- C (성실성): ${bigFiveScores.C}점
- E (외향성): ${bigFiveScores.E}점
- A (친화성): ${bigFiveScores.A}점
- N (신경성 - 낮을수록 안정적): ${bigFiveScores.N}점

### 기타 특성
- 성격/성향: ${otherScores.personality}점
- 업무 스타일: ${otherScores.workStyle}점
- 기술 친화도: ${otherScores.techAffinity}점
- AI 적응력: ${otherScores.aiAdaptability}점
- 창의성: ${otherScores.creativity}점
- AI 시대 역량: ${otherScores.aiAdvanced}점

## 연봉 가이드라인 (한국 기준, 2025년)
직업별로 현실적인 연봉을 제시하세요. 모든 직업이 같은 연봉이면 안 됩니다.

| 직군 | 신입 | 주니어(3-5년) | 시니어(7년+) |
|------|------|--------------|-------------|
| IT/개발 | 3,500~5,000만원 | 5,000~7,500만원 | 8,000~1.5억원 |
| 디자인 | 2,800~4,000만원 | 4,000~6,000만원 | 6,500~1억원 |
| 마케팅/기획 | 3,000~4,000만원 | 4,500~6,500만원 | 7,000~1.2억원 |
| 금융/회계 | 3,500~5,000만원 | 5,500~8,000만원 | 9,000~2억원 |
| 의료/전문직 | 4,000~6,000만원 | 7,000~1.2억원 | 1.5억원~ |
| 교육/상담 | 2,500~3,500만원 | 3,500~5,000만원 | 5,500~8,000만원 |
| 크리에이터 | 2,000~4,000만원 | 4,000~8,000만원 | 8,000만원~(수입변동) |

## 요청사항
위 분석 결과를 바탕으로 다음 JSON 형식으로 응답해주세요.
반드시 유효한 JSON만 출력하고, 다른 텍스트는 포함하지 마세요.

\`\`\`json
{
  "userProfile": {
    "summary": "당신은 ~한 성향의 사람입니다 (2-3문장으로 사용자 특성 요약)",
    "strengths": [
      { "title": "강점 제목", "description": "강점 설명 (1문장)" },
      { "title": "강점 제목", "description": "강점 설명 (1문장)" },
      { "title": "강점 제목", "description": "강점 설명 (1문장)" }
    ],
    "growthAreas": [
      { "title": "성장 포인트", "description": "개선 방향 (1문장)" },
      { "title": "성장 포인트", "description": "개선 방향 (1문장)" }
    ],
    "hollandType": {
      "primary": "탐구형(I)",
      "secondary": "예술형(A)",
      "interpretation": "분석력과 창의성이 조화를 이루는 유형입니다 (1-2문장)"
    },
    "personalityHighlight": "개방성이 높아 새로운 것을 배우는 데 강점이 있습니다 (1문장)",
    "aiReadinessScore": 75,
    "aiReadinessComment": "AI 도구 활용에 적극적이며 변화에 유연하게 대응합니다 (1문장)"
  },
  "recommendedJobs": [
    {
      "rank": 1,
      "title": "직업명 (한국에서 통용되는 명칭)",
      "jobType": "traditional|emerging",
      "description": "직업 설명 (1-2문장)",
      "matchReason": "추천 이유 (1-2문장)",
      "skills": ["스킬1", "스킬2", "스킬3", "스킬4"],
      "salaryRange": {
        "entry": "신입 연봉",
        "mid": "주니어 연봉",
        "senior": "시니어 연봉"
      },
      "difficulty": "easy|medium|hard",
      "growthOutlook": "rising|stable|declining",
      "aiReplacementRisk": 25
    }
  ],
  "jobsByCategory": [
    {
      "category": "IT/개발",
      "categoryMatchScore": 85,
      "description": "카테고리 매칭 이유 (1문장)",
      "jobs": [
        {
          "title": "직업명",
          "description": "직업 설명 (1문장)",
          "aiReplacementRisk": 25,
          "riskLevel": "safe|moderate|high",
          "category": "IT/개발",
          "matchScore": 85,
          "matchReason": "적합한 이유 (1문장)",
          "survivalStrategy": "AI 대응 전략 (1문장)",
          "requiredHolland": ["I", "R"],
          "requiredBigFive": { "O": 4, "C": 3 }
        }
      ]
    }
  ],
  "aiAnalysis": {
    "overallRisk": 30,
    "replacableTasks": ["AI 대체 가능 업무1", "업무2"],
    "humanOnlyTasks": ["인간 전용 업무1", "업무2"],
    "survivalStrategies": ["생존 전략1", "전략2"],
    "collaborationTips": ["AI 협업 팁1", "팁2"]
  },
  "roadmaps": []
}
\`\`\`

## 출력 규칙 (중요!)

### 한국 취업 시장 기준 (필수)
- 한국에서 실제 채용 공고가 있는 직업만 추천
- 직업명은 한국에서 통용되는 명칭 사용 (예: "프론트엔드 개발자" O, "Frontend Developer" X)
- 해외에만 있는 직업 금지 (예: "미국 변호사", "유럽 약사" 등)
- 연봉은 한국 기준 (2025년, 원화)
- 추천 불가 직업: Chief Happiness Officer, NFT 큐레이터 등 한국에서 거의 없는 직업

### 직업 분류 (jobType)
- traditional: 한국에서 10년 이상 인지도 있는 직업 (개발자, 디자이너, 마케터, 교사, 회계사 등)
- emerging: 최근 5년 내 등장하거나 주목받는 직업 (AI 프롬프트 엔지니어, 데이터 라벨러, 노코드 개발자, 콘텐츠 크리에이터 등)
- 10개 중 traditional 5개, emerging 5개로 균형 있게 추천

### 기타 규칙
1. userProfile: 사용자 성향 분석 (strengths 3개, growthAreas 2개 필수)
2. recommendedJobs: 정확히 10개 직업 추천 (rank 1-10)
3. jobsByCategory: 4개 카테고리 (IT/개발, 디자인/창작, 비즈니스, 전문직)
4. 각 카테고리에 2개 직업만 포함
5. aiReplacementRisk: 0-100 숫자
6. riskLevel: 30미만="safe", 30-60="moderate", 60이상="high"
7. roadmaps: 빈 배열 [] (별도 API에서 생성)
8. 모든 텍스트는 한글, 최대한 간결하게
9. 연봉은 위 가이드라인 참고하여 직업별로 다르게

JSON만 출력하세요.`;

  return prompt;
}

/**
 * Gemini 응답에서 JSON 추출
 *
 * 비유: '편지에서 중요한 내용만 뽑아내는 것'과 같아요.
 * AI가 JSON 외에 다른 텍스트를 포함할 수 있으므로,
 * JSON 부분만 정확히 추출합니다.
 */
export function extractJsonFromResponse(response: string): string {
  // 방법 1: ```json ... ``` 블록 찾기
  const jsonBlockMatch = response.match(/```json\s*([\s\S]*?)\s*```/);
  if (jsonBlockMatch) {
    return jsonBlockMatch[1].trim();
  }

  // 방법 2: ``` ... ``` 블록 찾기
  const codeBlockMatch = response.match(/```\s*([\s\S]*?)\s*```/);
  if (codeBlockMatch) {
    return codeBlockMatch[1].trim();
  }

  // 방법 3: { 로 시작하고 } 로 끝나는 부분 찾기
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return jsonMatch[0].trim();
  }

  // 그대로 반환
  return response.trim();
}
