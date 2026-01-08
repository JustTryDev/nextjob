/**
 * 로드맵 생성용 프롬프트 템플릿
 *
 * 비유: '맞춤형 학습 계획표 요청서'와 같아요.
 * 사용자가 선택한 특정 직업에 대해서만 상세 로드맵을 생성합니다.
 *
 * 왜 별도 API로 분리했나요?
 * 1. 토큰 최적화: 처음엔 직업 추천만, 필요할 때만 로드맵 생성
 * 2. 응답 속도: 초기 분석이 빨라짐
 * 3. 사용자 경험: 관심있는 직업만 상세 정보 제공
 */

import { PreSurveyInfo } from "@/types/survey";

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
 * 로드맵 생성 프롬프트
 *
 * @param jobTitle - 로드맵을 생성할 직업명
 * @param preSurveyInfo - 사용자 기본 정보
 * @returns Gemini API에 전송할 프롬프트 문자열
 */
export function generateRoadmapPrompt(
  jobTitle: string,
  preSurveyInfo: PreSurveyInfo
): string {
  const prompt = `당신은 커리어 로드맵 전문가입니다.
사용자가 "${jobTitle}" 직업을 목표로 할 때 필요한 상세 로드맵을 생성해주세요.

## 사용자 정보
- 현재 상태: ${getCurrentStatusLabel(preSurveyInfo.currentStatus)}
- 나이대: ${getAgeGroupLabel(preSurveyInfo.ageGroup)}
${preSurveyInfo.currentJob ? `- 현재 직업: ${preSurveyInfo.currentJob}` : ""}
${preSurveyInfo.major ? `- 전공: ${preSurveyInfo.major}` : ""}

## 요청사항
아래 JSON 형식으로 "${jobTitle}" 진입을 위한 상세 로드맵을 작성해주세요.
반드시 유효한 JSON만 출력하세요.

\`\`\`json
{
  "jobTitle": "${jobTitle}",
  "totalDuration": "총 소요 기간 (예: 6개월~1년)",
  "currentUserStatus": "${preSurveyInfo.currentStatus}",
  "phases": [
    {
      "step": 1,
      "title": "단계 제목",
      "description": "이 단계에서 해야 할 일 (2-3문장)",
      "duration": "소요 기간 (예: 2개월)",
      "skills": ["배워야 할 스킬1", "스킬2", "스킬3"],
      "resources": [
        {
          "type": "course",
          "title": "강의/리소스 이름",
          "url": "https://실제URL.com",
          "isFree": true,
          "estimatedCost": "무료"
        }
      ],
      "milestoneType": "mindset|learning|tools|advanced|practice|portfolio|networking|job"
    }
  ]
}
\`\`\`

## 출력 규칙
1. phases: 정확히 8단계로 구성 (아래 구조 필수)
   - 1단계 (mindset): 마인드셋 - 해당 직업 이해, 자기분석, 동기 부여
   - 2단계 (learning): 기초 학습 - 핵심 개념, 용어, 기초 이론 습득
   - 3단계 (tools): 도구 학습 - 필수 툴/기술/소프트웨어 익히기
   - 4단계 (advanced): 심화 학습 - 이론 심화, 전문 지식, 고급 기술
   - 5단계 (practice): 실습/프로젝트 - 실전 연습, 토이 프로젝트, 사이드 프로젝트
   - 6단계 (portfolio): 포트폴리오 - 작품 정리, 사례 구축, 깃허브/블로그 정리
   - 7단계 (networking): 네트워킹 - 커뮤니티 참여, 멘토 찾기, 오픈채팅/컨퍼런스
   - 8단계 (job): 취업/이직 - 이력서, 면접 준비, 연봉 협상, 입사
2. 각 단계는 현실적인 기간 설정 (총 8-12개월 권장)
3. resources: 각 단계에 1-2개씩, 실제 존재하는 리소스 추천
   - course: 인프런, 패스트캠퍼스, 클래스101, Udemy, Coursera 등
   - book: 실제 출판된 책 (한국어 우선)
   - certificate: 실제 자격증 (한국에서 인정받는 것)
   - portfolio: 포트폴리오 예시
   - community: 오픈카톡, 슬랙, 디스코드 커뮤니티
4. URL은 실제로 접근 가능한 도메인 사용 (예시 URL 금지)
   - 정확한 URL 모르면 메인 도메인만 (예: https://www.inflearn.com)
5. milestoneType: 각 단계에 맞는 타입 사용
   - mindset: 마인드셋/자기분석 단계
   - learning: 기초 학습 단계
   - tools: 도구/기술 학습 단계
   - advanced: 심화 학습 단계
   - practice: 실습/프로젝트 단계
   - portfolio: 포트폴리오 구축 단계
   - networking: 네트워킹/커뮤니티 단계
   - job: 취업/이직 단계
6. 사용자의 현재 상태(${getCurrentStatusLabel(preSurveyInfo.currentStatus)})를 고려하여 현실적인 로드맵 제시
7. 한국 취업 시장 기준으로 작성 (한국 리소스 우선)

JSON만 출력하세요.`;

  return prompt;
}

/**
 * 로드맵 응답에서 JSON 추출
 */
export function extractRoadmapJson(response: string): string {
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

  return response.trim();
}
