"use client";

import { UserProfile } from "@/types/survey";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

/**
 * 사용자 프로필 섹션 컴포넌트
 *
 * 비유: '나의 성향 분석 리포트'와 같아요.
 * 직업 추천 전에 "당신은 이런 사람입니다"를 먼저 보여줘서
 * 사용자가 자기 자신을 이해하고, 비슷한 성향에 어울리는
 * 직업을 스스로 찾을 수 있도록 도와줍니다.
 *
 * 왜 직업 추천보다 먼저 보여주나요?
 * - 사용자가 "아, 내가 이런 사람이구나?"를 먼저 깨달음
 * - 추천된 직업 외에도 자기에게 맞는 직업을 스스로 찾을 수 있는 가이드 제공
 * - 자기 이해 → 진로 탐색의 자연스러운 흐름
 */

interface UserProfileSectionProps {
  userProfile: UserProfile;
}

export default function UserProfileSection({
  userProfile,
}: UserProfileSectionProps) {
  // AI 적응력 점수에 따른 색상
  const getReadinessColor = (score: number) => {
    if (score >= 70) return "text-green-600";
    if (score >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  // AI 적응력 Progress bar 색상
  const getProgressColor = (score: number) => {
    if (score >= 70) return "bg-green-500";
    if (score >= 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <section className="mb-12">
      {/* 섹션 헤더 */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          나의 성향 분석
        </h2>
        <p className="text-text-secondary">
          당신의 성격과 역량을 분석한 결과입니다
        </p>
      </div>

      {/* 프로필 요약 카드 */}
      <Card className="mb-6 border-primary/20 bg-primary-light/10">
        <CardContent className="pt-6">
          <p className="text-lg text-foreground leading-relaxed">
            {userProfile.summary}
          </p>
        </CardContent>
      </Card>

      {/* 강점 & 성장 포인트 그리드 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 강점 카드 */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-2xl">✨</span>
              나의 강점
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {userProfile.strengths.map((strength, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">
                      {strength.title}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {strength.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* 성장 포인트 카드 */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              성장 포인트
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {userProfile.growthAreas.map((area, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{area.title}</p>
                    <p className="text-sm text-text-secondary">
                      {area.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Holland 유형 & 성격 특성 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Holland 유형 카드 */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              직업 흥미 유형
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-3">
              <Badge variant="default" className="text-sm">
                {userProfile.hollandType.primary}
              </Badge>
              <Badge variant="secondary" className="text-sm">
                {userProfile.hollandType.secondary}
              </Badge>
            </div>
            <p className="text-sm text-text-secondary">
              {userProfile.hollandType.interpretation}
            </p>
          </CardContent>
        </Card>

        {/* 성격 특성 카드 */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-2xl">💡</span>
              성격 특성
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-text-secondary">
              {userProfile.personalityHighlight}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* AI 시대 적응력 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            AI 시대 적응력
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1">
              <Progress
                value={userProfile.aiReadinessScore}
                className="h-3"
              />
            </div>
            <span
              className={`text-2xl font-bold ${getReadinessColor(
                userProfile.aiReadinessScore
              )}`}
            >
              {userProfile.aiReadinessScore}점
            </span>
          </div>
          <p className="text-sm text-text-secondary">
            {userProfile.aiReadinessComment}
          </p>
        </CardContent>
      </Card>

      {/* 안내 메시지 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>💬 Tip:</strong> 위 분석을 참고하여 아래 추천 직업 외에도
          나와 비슷한 성향에 어울리는 다른 직업들을 탐색해보세요!
        </p>
      </div>
    </section>
  );
}
