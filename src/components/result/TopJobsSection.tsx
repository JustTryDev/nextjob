"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RecommendedJob } from "@/types/survey";

/**
 * TOP 10 추천 직업 섹션 (탭 + 아코디언 형태)
 *
 * 비유: '서랍장'과 같아요.
 * 평소에는 접혀 있어서 핵심 정보만 보이고,
 * 열면 상세 정보가 나타납니다.
 *
 * 직업 분류:
 * - 대중적 직업 (traditional): 10년 이상 인지도 있는 직업
 * - 신규 직업 (emerging): 최근 5년 내 등장한 직업
 */

// 탭 타입
type JobTab = "all" | "traditional" | "emerging";

interface TopJobsSectionProps {
  jobs: RecommendedJob[];
  selectedJobTitle?: string;
  onJobSelect: (job: RecommendedJob) => void;
}

export default function TopJobsSection({
  jobs,
  selectedJobTitle,
  onJobSelect,
}: TopJobsSectionProps) {
  // 현재 선택된 탭
  const [activeTab, setActiveTab] = useState<JobTab>("all");

  // 탭에 따라 직업 필터링
  const filteredJobs = jobs.filter((job) => {
    if (activeTab === "all") return true;
    // jobType이 없으면 traditional로 기본 처리 (기존 데이터 호환)
    const jobType = job.jobType || "traditional";
    return jobType === activeTab;
  });

  // 각 탭의 직업 수
  const traditionalCount = jobs.filter(
    (job) => (job.jobType || "traditional") === "traditional"
  ).length;
  const emergingCount = jobs.filter(
    (job) => job.jobType === "emerging"
  ).length;
  // AI 대체율에 따른 색상
  const getAIRiskColor = (risk: number) => {
    if (risk < 30) return "text-green-600 bg-green-100";
    if (risk < 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  // 성장 전망 한글 변환
  const getGrowthText = (outlook: string) => {
    switch (outlook) {
      case "rising": return "📈 상승";
      case "stable": return "➡️ 안정";
      case "declining": return "📉 하락";
      default: return outlook;
    }
  };

  // 난이도 한글 변환
  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "쉬움";
      case "medium": return "보통";
      case "hard": return "어려움";
      default: return difficulty;
    }
  };

  // 성장 전망에 따른 뱃지 스타일
  const getGrowthBadgeStyle = (outlook: string) => {
    switch (outlook) {
      case "rising":
        return "text-green-600 border-green-300 bg-green-50";
      case "stable":
        return "text-blue-600 border-blue-300 bg-blue-50";
      case "declining":
        return "text-orange-600 border-orange-300 bg-orange-50";
      default:
        return "";
    }
  };

  // jobType 뱃지 렌더링
  const getJobTypeBadge = (jobType: "traditional" | "emerging" | undefined) => {
    if (jobType === "emerging") {
      return (
        <Badge className="bg-purple-100 text-purple-700 text-[10px] ml-2">
          신규
        </Badge>
      );
    }
    return null; // traditional은 표시하지 않음 (기본값)
  };

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-foreground mb-2">
        추천 직업 TOP 10
      </h2>
      <p className="text-sm text-text-secondary mb-4">
        설문 결과를 바탕으로 AI가 분석한 맞춤 직업입니다. 클릭하면 상세 정보를 확인할 수 있어요.
      </p>

      {/* 탭 버튼 */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <Button
          variant={activeTab === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("all")}
        >
          전체 ({jobs.length})
        </Button>
        <Button
          variant={activeTab === "traditional" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("traditional")}
          className="gap-1"
        >
          <span>🏢</span> 대중적 직업 ({traditionalCount})
        </Button>
        <Button
          variant={activeTab === "emerging" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("emerging")}
          className="gap-1"
        >
          <span>🚀</span> 신규 직업 ({emergingCount})
        </Button>
      </div>

      {/* 탭 설명 */}
      {activeTab !== "all" && (
        <p className="text-xs text-text-tertiary mb-4 p-2 bg-gray-50 rounded">
          {activeTab === "traditional"
            ? "🏢 대중적 직업: 한국에서 10년 이상 인지도가 있는 안정적인 직업들이에요."
            : "🚀 신규 직업: 최근 5년 내 등장하거나 주목받는 새로운 직업들이에요."}
        </p>
      )}

      <div className="border border-border rounded-lg overflow-hidden">
        <Accordion type="single" collapsible className="w-full">
          {filteredJobs.map((job) => (
            <AccordionItem key={job.rank} value={`job-${job.rank}`}>
              {/* 접힌 상태: 핵심 정보만 표시 */}
              <AccordionTrigger className="px-4 hover:no-underline hover:bg-gray-50">
                <div className="flex items-center gap-4 flex-1">
                  {/* 순위 */}
                  <div className="w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm flex-shrink-0">
                    {job.rank}
                  </div>

                  {/* 직업명 + 신규 뱃지 */}
                  <div className="flex-1 text-left flex items-center">
                    <span className="font-semibold text-foreground">
                      {job.title}
                    </span>
                    {getJobTypeBadge(job.jobType)}
                  </div>

                  {/* 연봉 */}
                  <div className="hidden sm:block text-sm text-text-secondary">
                    {job.salaryRange.mid}
                  </div>

                  {/* AI 대체율 */}
                  <div
                    className={`text-xs font-medium px-2 py-1 rounded-full ${getAIRiskColor(job.aiReplacementRisk)}`}
                  >
                    AI {job.aiReplacementRisk}%
                  </div>
                </div>
              </AccordionTrigger>

              {/* 펼친 상태: 상세 정보 */}
              <AccordionContent className="px-4 bg-gray-50">
                <div className="space-y-4 pt-2">
                  {/* 설명 */}
                  <p className="text-sm text-text-secondary">
                    📝 {job.description}
                  </p>

                  {/* 추천 이유 */}
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <p className="text-sm text-primary">
                      <strong>💡 추천 이유:</strong> {job.matchReason}
                    </p>
                  </div>

                  {/* 필요 스킬 */}
                  <div>
                    <p className="text-xs text-text-tertiary mb-2">
                      🛠️ 필요 스킬
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {job.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="text-xs px-2 py-1 bg-white border border-gray-200 rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 상세 정보 그리드 */}
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-text-tertiary text-xs mb-1">예상 연봉</p>
                      <p className="font-medium text-foreground">
                        {job.salaryRange.mid}
                      </p>
                    </div>
                    <div>
                      <p className="text-text-tertiary text-xs mb-1">진입 난이도</p>
                      <p className="font-medium text-foreground">
                        {getDifficultyText(job.difficulty)}
                      </p>
                    </div>
                    <div>
                      <p className="text-text-tertiary text-xs mb-1">성장 전망</p>
                      <Badge
                        variant="outline"
                        className={`text-xs ${getGrowthBadgeStyle(job.growthOutlook)}`}
                      >
                        {getGrowthText(job.growthOutlook)}
                      </Badge>
                    </div>
                  </div>

                  {/* 로드맵 보기 버튼 */}
                  <div className="pt-2">
                    <Button
                      variant={selectedJobTitle === job.title ? "default" : "outline"}
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJobSelect(job);
                      }}
                      className="w-full sm:w-auto"
                    >
                      {selectedJobTitle === job.title
                        ? "✓ 로드맵 보기 중"
                        : "🗺️ 로드맵 보기"}
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
