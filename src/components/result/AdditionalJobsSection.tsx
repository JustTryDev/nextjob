"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { JobCategory, JobsByCategory, CategoryJob } from "@/types/survey";

/**
 * 추가 직업 섹션 (8개 카테고리 탭)
 *
 * 비유: '백화점 층별 안내'와 같아요.
 * 각 층(카테고리)마다 다양한 매장(직업)이 있고,
 * 사용자의 취향(설문 결과)에 맞는 매장을 추천해줍니다.
 */

interface AdditionalJobsSectionProps {
  jobsByCategory: JobsByCategory[];
}

export default function AdditionalJobsSection({
  jobsByCategory,
}: AdditionalJobsSectionProps) {
  // 카테고리 탭 목록
  const categories: JobCategory[] = [
    "IT/개발",
    "디자인/창작",
    "의료/복지",
    "교육",
    "비즈니스",
    "서비스",
    "전문직",
    "제조/기술",
  ];

  // AI 대체율에 따른 색상
  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "safe":
        return "text-green-600 bg-green-100 border-green-200";
      case "moderate":
        return "text-yellow-600 bg-yellow-100 border-yellow-200";
      case "high":
        return "text-red-600 bg-red-100 border-red-200";
      default:
        return "";
    }
  };

  // 적합도 점수에 따른 배경 색상
  const getMatchScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-blue-600";
    return "text-gray-600";
  };

  // 카테고리 아이콘
  const getCategoryIcon = (category: JobCategory) => {
    switch (category) {
      case "IT/개발": return "💻";
      case "디자인/창작": return "🎨";
      case "의료/복지": return "🏥";
      case "교육": return "📚";
      case "비즈니스": return "💼";
      case "서비스": return "🛎️";
      case "전문직": return "⚖️";
      case "제조/기술": return "🔧";
      default: return "📌";
    }
  };

  // 직업 카드 렌더링
  const renderJobCard = (job: CategoryJob) => (
    <Card key={job.title} className="border-border hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-foreground">{job.title}</h4>
              {/* 안전/위험 마크 */}
              {job.riskLevel === "safe" && (
                <span className="text-green-500" title="AI 대체 위험 낮음">🌟</span>
              )}
              {job.riskLevel === "high" && (
                <span className="text-orange-500" title="AI 대체 위험 높음">⚠️</span>
              )}
            </div>
            <p className="text-sm text-text-secondary">{job.description}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            {/* AI 대체율 */}
            <Badge
              variant="outline"
              className={`text-xs ${getRiskColor(job.riskLevel)}`}
            >
              AI {job.aiReplacementRisk}%
            </Badge>
            {/* 적합도 점수 */}
            {job.matchScore && (
              <span className={`text-xs font-medium ${getMatchScoreColor(job.matchScore)}`}>
                적합도 {job.matchScore}%
              </span>
            )}
          </div>
        </div>

        {/* 적합 이유 */}
        {job.matchReason && (
          <div className="text-xs text-text-tertiary bg-gray-50 p-2 rounded mb-2">
            💡 {job.matchReason}
          </div>
        )}

        {/* 생존 전략 (위험한 직업에만 표시) */}
        {job.riskLevel === "high" && job.survivalStrategy && (
          <div className="text-xs p-2 bg-blue-50 rounded border border-blue-100">
            <span className="text-blue-700">
              <strong>대처 방법:</strong> {job.survivalStrategy}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );

  // 해당 카테고리의 데이터 찾기
  const getCategoryData = (category: JobCategory): JobsByCategory | undefined => {
    return jobsByCategory.find((c) => c.category === category);
  };

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-foreground mb-2">
        더 많은 직업들
      </h2>
      <p className="text-sm text-text-secondary mb-6">
        8개 카테고리별로 다양한 직업을 탐색해보세요. AI 시대에 주목할 만한 직업들입니다.
      </p>

      <Tabs defaultValue="IT/개발" className="w-full">
        {/* 탭 목록 - 가로 스크롤 */}
        <div className="overflow-x-auto -mx-2 px-2 pb-2">
          <TabsList className="inline-flex w-max gap-1 bg-gray-100 p-1">
            {categories.map((category) => {
              const categoryData = getCategoryData(category);
              return (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="flex items-center gap-1 whitespace-nowrap text-xs sm:text-sm px-3 py-1.5"
                >
                  <span>{getCategoryIcon(category)}</span>
                  <span>{category}</span>
                  {categoryData && (
                    <span className="hidden sm:inline text-xs text-text-tertiary">
                      ({categoryData.jobs.length})
                    </span>
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        {/* 탭 콘텐츠 */}
        {categories.map((category) => {
          const categoryData = getCategoryData(category);

          return (
            <TabsContent key={category} value={category} className="mt-4">
              {categoryData ? (
                <>
                  {/* 카테고리 설명 및 적합도 */}
                  <div className="p-4 bg-primary/5 rounded-lg mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <p className="text-sm text-foreground font-medium">
                        {getCategoryIcon(category)} {category}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {categoryData.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-tertiary">카테고리 적합도</span>
                      <Badge variant="secondary" className="font-bold">
                        {categoryData.categoryMatchScore}%
                      </Badge>
                    </div>
                  </div>

                  {/* 직업 그리드 */}
                  <div className="grid gap-4 md:grid-cols-2">
                    {categoryData.jobs
                      .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
                      .map((job) => renderJobCard(job))}
                  </div>
                </>
              ) : (
                <div className="p-8 text-center text-text-secondary">
                  해당 카테고리의 직업 정보를 불러올 수 없습니다.
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>

      {/* 범례 */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-xs text-text-tertiary mb-2">범례</p>
        <div className="flex flex-wrap gap-4 text-xs">
          <span className="flex items-center gap-1">
            <span className="text-green-500">🌟</span> 숨은 보석 (AI 대체 위험 낮음)
          </span>
          <span className="flex items-center gap-1">
            <span className="text-orange-500">⚠️</span> 주의 필요 (AI 대체 위험 높음)
          </span>
          <span className="flex items-center gap-1">
            <span className={getRiskColor("safe").split(" ")[0]}>●</span> 안전 (30% 미만)
          </span>
          <span className="flex items-center gap-1">
            <span className={getRiskColor("moderate").split(" ")[0]}>●</span> 보통 (30-60%)
          </span>
          <span className="flex items-center gap-1">
            <span className={getRiskColor("high").split(" ")[0]}>●</span> 높음 (60% 이상)
          </span>
        </div>
      </div>
    </section>
  );
}
