"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { RecommendedJob, CareerRoadmap, PreSurveyInfo } from "@/types/survey";
import { useSurveyStore } from "@/store/surveyStore";

// 결과 컴포넌트들
import UserProfileSection from "@/components/result/UserProfileSection";
import TopJobsSection from "@/components/result/TopJobsSection";
import AdditionalJobsSection from "@/components/result/AdditionalJobsSection";
import RoadmapTimeline from "@/components/result/RoadmapTimeline";

// 데모 데이터 (폴백용)
import {
  demoRecommendedJobs,
  demoRoadmaps,
  demoAIAnalysis,
  demoUserProfile,
  jobsByCategory as demoJobsByCategory,
} from "@/data/demoResultData";

/**
 * 결과 페이지
 *
 * 비유: '종합 성적표'와 같아요.
 * 설문 결과를 바탕으로 AI가 분석한 내용을 보여줍니다.
 *
 * 구성:
 * 1. TOP 10 추천 직업
 * 2. 더 많은 직업들 (숨은 보석 / 주의 필요)
 * 3. 선택한 직업의 로드맵 (On-demand 로딩)
 * 4. AI 대체 분석
 */

export default function ResultPage() {
  const router = useRouter();

  // 전역 상태에서 분석 결과 및 사용자 정보 가져오기
  const { analysisResult, isAnalyzing, preSurveyInfo, resetSurvey } = useSurveyStore();

  // 선택된 직업 (로드맵 표시용)
  const [selectedJob, setSelectedJob] = useState<RecommendedJob | null>(null);

  // 로드맵 관련 상태 (On-demand 로딩)
  const [loadedRoadmaps, setLoadedRoadmaps] = useState<Record<string, CareerRoadmap>>({});
  const [isLoadingRoadmap, setIsLoadingRoadmap] = useState(false);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);

  // 데이터 준비 (API 결과 또는 데모 데이터 폴백)
  const userProfile = analysisResult?.userProfile || demoUserProfile;
  const recommendedJobs = analysisResult?.recommendedJobs || demoRecommendedJobs;
  const initialRoadmaps = analysisResult?.roadmaps || demoRoadmaps;
  const aiAnalysis = analysisResult?.aiAnalysis || demoAIAnalysis;
  const jobsByCategory = analysisResult?.jobsByCategory || demoJobsByCategory;

  // 분석 결과가 없으면 설문 페이지로 리다이렉트
  useEffect(() => {
    // 분석 중이 아니고 결과도 없으면 설문으로 이동
    // (단, 개발 편의를 위해 데모 데이터로 폴백하므로 주석 처리)
    // if (!isAnalyzing && !analysisResult) {
    //   router.push("/survey");
    // }
  }, [analysisResult, isAnalyzing, router]);

  // 로드맵 가져오기 (캐시 또는 API 호출)
  const fetchRoadmap = useCallback(async (jobTitle: string) => {
    // 1. 이미 로드된 로드맵 확인
    if (loadedRoadmaps[jobTitle]) {
      return loadedRoadmaps[jobTitle];
    }

    // 2. 초기 로드맵에서 찾기 (분석 시 함께 온 경우)
    const existingRoadmap = initialRoadmaps.find((r) => r.jobTitle === jobTitle);
    if (existingRoadmap) {
      setLoadedRoadmaps((prev) => ({ ...prev, [jobTitle]: existingRoadmap }));
      return existingRoadmap;
    }

    // 3. API에서 새로 생성
    setIsLoadingRoadmap(true);
    setRoadmapError(null);

    try {
      const response = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle,
          preSurveyInfo: preSurveyInfo as PreSurveyInfo,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setLoadedRoadmaps((prev) => ({ ...prev, [jobTitle]: result.data }));
        return result.data;
      } else {
        setRoadmapError(result.error || "로드맵 생성에 실패했습니다.");
        return null;
      }
    } catch (error) {
      setRoadmapError("네트워크 오류가 발생했습니다.");
      return null;
    } finally {
      setIsLoadingRoadmap(false);
    }
  }, [loadedRoadmaps, initialRoadmaps, preSurveyInfo]);

  // 선택된 직업의 로드맵
  const selectedRoadmap: CareerRoadmap | null = selectedJob
    ? loadedRoadmaps[selectedJob.title] || null
    : null;

  // 직업 선택 핸들러 (로드맵 On-demand 로딩)
  const handleJobSelect = async (job: RecommendedJob) => {
    setSelectedJob(job);

    // 로드맵 가져오기
    await fetchRoadmap(job.title);

    // 로드맵 섹션으로 스크롤
    setTimeout(() => {
      document.getElementById("roadmap")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // 다시 검사하기 핸들러
  const handleRetake = () => {
    resetSurvey();
    router.push("/survey");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* 헤더 */}
      <header className="border-b border-border">
        <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-foreground">
            넥스트잡
          </Link>
          <Button variant="ghost" size="sm" onClick={handleRetake}>
            다시 검사하기
          </Button>
        </nav>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            분석 완료
          </Badge>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            당신의 분석 결과가 나왔어요!
          </h1>
          <p className="text-text-secondary">
            설문 결과를 바탕으로 AI가 분석한 맞춤 커리어 리포트입니다
          </p>
        </div>

        {/* 섹션 0: 사용자 프로필 분석 (새로 추가) */}
        <UserProfileSection userProfile={userProfile} />

        {/* 섹션 1: TOP 10 추천 직업 */}
        <TopJobsSection
          jobs={recommendedJobs}
          selectedJobTitle={selectedJob?.title}
          onJobSelect={handleJobSelect}
        />

        {/* 섹션 2: 커리어 로드맵 (On-demand 로딩) */}
        <RoadmapTimeline
          roadmap={selectedRoadmap}
          jobTitle={selectedJob?.title || ""}
          isLoading={isLoadingRoadmap}
          error={roadmapError}
        />

        {/* 섹션 3: 더 많은 직업들 (8개 카테고리 탭) */}
        <AdditionalJobsSection
          jobsByCategory={jobsByCategory}
        />

        {/* 섹션 4: AI 대체 분석 */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-6">
            AI 대체 가능성 분석
          </h2>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* AI가 대체할 수 있는 업무 */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className="text-orange-500">⚠️</span>
                    AI가 대체할 수 있는 업무
                  </h3>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    {aiAnalysis.replacableTasks.map((task, index) => (
                      <li key={index}>• {task}</li>
                    ))}
                  </ul>
                </div>

                {/* 인간만이 할 수 있는 업무 */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    인간만이 할 수 있는 업무
                  </h3>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    {aiAnalysis.humanOnlyTasks.map((task, index) => (
                      <li key={index}>• {task}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 생존 전략 */}
              <div className="mt-6 pt-6 border-t border-border">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-primary">💡</span>
                  AI 시대 생존 전략
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  {aiAnalysis.survivalStrategies.map((strategy, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-text-secondary">{strategy}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI 협업 팁 */}
              <div className="mt-6 pt-6 border-t border-border">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-blue-500">🤝</span>
                  AI와 협업하는 방법
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  {aiAnalysis.collaborationTips.map((tip, index) => (
                    <div key={index} className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-blue-700">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 안내 메시지 */}
        <div className="text-center py-8 border-t border-border">
          <p className="text-text-tertiary text-sm mb-4">
            이 결과는 AI 분석을 기반으로 한 참고용입니다.
            <br />
            실제 진로 결정은 전문 상담과 함께 신중하게 결정하세요.
          </p>
          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={handleRetake}>
              다시 검사하기
            </Button>
            <Link href="/">
              <Button>홈으로 돌아가기</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
