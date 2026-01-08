"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CareerRoadmap, RoadmapStep } from "@/types/survey";

/**
 * 로드맵 타임라인 컴포넌트
 *
 * 비유: '지하철 노선도'와 같아요.
 * 현재 위치에서 목표(직업)까지 어떤 역(단계)을 거쳐야 하는지
 * 한눈에 보여줍니다. 각 역을 클릭하면 상세 정보를 볼 수 있어요.
 */

interface RoadmapTimelineProps {
  roadmap: CareerRoadmap | null;
  jobTitle: string;
  isLoading?: boolean;  // 로드맵 로딩 중
  error?: string | null; // 로드맵 로딩 에러
}

export default function RoadmapTimeline({
  roadmap,
  jobTitle,
  isLoading = false,
  error = null,
}: RoadmapTimelineProps) {
  // 선택된 단계 (클릭 시 상세 정보 표시)
  const [selectedStep, setSelectedStep] = useState<number | null>(null);

  // 로딩 중 상태
  if (isLoading) {
    return (
      <section className="mb-12" id="roadmap">
        <h2 className="text-xl font-bold text-foreground mb-2">
          커리어 로드맵
        </h2>
        <Card className="border-border">
          <CardContent className="p-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-text-secondary">
                <strong>{jobTitle}</strong> 로드맵을 생성하고 있어요...
              </p>
              <p className="text-xs text-text-tertiary">
                AI가 맞춤형 커리어 로드맵을 작성 중입니다
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  // 에러 상태
  if (error) {
    return (
      <section className="mb-12" id="roadmap">
        <h2 className="text-xl font-bold text-foreground mb-2">
          커리어 로드맵
        </h2>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-8 text-center">
            <p className="text-red-600 mb-2">
              로드맵 생성에 실패했습니다
            </p>
            <p className="text-sm text-red-500">
              {error}
            </p>
            <p className="text-xs text-text-tertiary mt-2">
              다른 직업을 선택하거나 잠시 후 다시 시도해주세요
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  // 로드맵 없음 (직업 미선택)
  if (!roadmap) {
    return (
      <section className="mb-12" id="roadmap">
        <h2 className="text-xl font-bold text-foreground mb-2">
          커리어 로드맵
        </h2>
        <Card className="border-border">
          <CardContent className="p-8 text-center">
            <p className="text-text-secondary">
              위에서 관심 있는 직업을 선택하면<br />
              상세 로드맵을 확인할 수 있어요
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  // 마일스톤 타입별 아이콘
  const getMilestoneIcon = (type: string) => {
    switch (type) {
      case "learning": return "📚";
      case "practice": return "💻";
      case "certification": return "📜";
      case "job": return "🎯";
      default: return "📌";
    }
  };

  // 마일스톤 타입별 색상
  const getMilestoneColor = (type: string, isActive: boolean) => {
    if (!isActive) return "bg-gray-200 border-gray-300";

    switch (type) {
      case "learning": return "bg-blue-500 border-blue-600";
      case "practice": return "bg-purple-500 border-purple-600";
      case "certification": return "bg-green-500 border-green-600";
      case "job": return "bg-primary border-primary";
      default: return "bg-gray-500 border-gray-600";
    }
  };

  return (
    <section className="mb-12" id="roadmap">
      <h2 className="text-xl font-bold text-foreground mb-2">
        {jobTitle} 로드맵
      </h2>
      <p className="text-sm text-text-secondary mb-6">
        총 예상 기간: <strong>{roadmap.totalDuration}</strong> | 각 단계를 클릭해서 상세 정보를 확인하세요
      </p>

      {/* 타임라인 (지하철 노선도 스타일) */}
      <Card className="border-border mb-6">
        <CardContent className="p-6">
          {/* 데스크톱: 가로 타임라인 */}
          <div className="hidden md:block">
            <div className="relative">
              {/* 연결선 */}
              <div className="absolute top-6 left-8 right-8 h-1 bg-gray-200 rounded" />

              {/* 단계들 */}
              <div className="flex justify-between relative">
                {roadmap.phases.map((phase, index) => (
                  <div
                    key={phase.step}
                    className="flex flex-col items-center cursor-pointer group"
                    onClick={() => setSelectedStep(selectedStep === phase.step ? null : phase.step)}
                  >
                    {/* 노드 (역) */}
                    <div
                      className={`w-12 h-12 rounded-full border-4 flex items-center justify-center text-xl transition-all z-10
                        ${getMilestoneColor(phase.milestoneType, true)}
                        ${selectedStep === phase.step ? "ring-4 ring-primary/30 scale-110" : ""}
                        group-hover:scale-105
                      `}
                    >
                      {getMilestoneIcon(phase.milestoneType)}
                    </div>

                    {/* 단계 정보 */}
                    <div className="mt-3 text-center">
                      <p className="text-xs text-text-tertiary">Step {phase.step}</p>
                      <p className="font-medium text-foreground text-sm">{phase.title}</p>
                      <p className="text-xs text-text-secondary">{phase.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 모바일: 세로 타임라인 */}
          <div className="md:hidden">
            <div className="relative pl-8">
              {/* 연결선 */}
              <div className="absolute left-6 top-0 bottom-0 w-1 bg-gray-200 rounded" />

              {/* 단계들 */}
              <div className="space-y-6">
                {roadmap.phases.map((phase) => (
                  <div
                    key={phase.step}
                    className="flex items-start cursor-pointer group"
                    onClick={() => setSelectedStep(selectedStep === phase.step ? null : phase.step)}
                  >
                    {/* 노드 */}
                    <div
                      className={`w-10 h-10 rounded-full border-4 flex items-center justify-center text-lg transition-all z-10 -ml-5
                        ${getMilestoneColor(phase.milestoneType, true)}
                        ${selectedStep === phase.step ? "ring-4 ring-primary/30 scale-110" : ""}
                      `}
                    >
                      {getMilestoneIcon(phase.milestoneType)}
                    </div>

                    {/* 정보 */}
                    <div className="ml-4">
                      <p className="text-xs text-text-tertiary">Step {phase.step} · {phase.duration}</p>
                      <p className="font-medium text-foreground">{phase.title}</p>
                      <p className="text-sm text-text-secondary">{phase.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 선택된 단계 상세 정보 */}
      {selectedStep && (
        <StepDetail
          step={roadmap.phases.find(p => p.step === selectedStep)!}
          onClose={() => setSelectedStep(null)}
        />
      )}
    </section>
  );
}

/**
 * 단계 상세 정보 컴포넌트
 */
interface StepDetailProps {
  step: RoadmapStep;
  onClose: () => void;
}

function StepDetail({ step, onClose }: StepDetailProps) {
  return (
    <Card className="border-primary bg-primary/5 animate-in fade-in slide-in-from-top-2 duration-300">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <span className="text-primary">Step {step.step}</span>
            {step.title}
          </CardTitle>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-foreground p-1"
          >
            ✕
          </button>
        </div>
        <p className="text-sm text-text-secondary">{step.description}</p>
        <p className="text-xs text-primary font-medium">예상 기간: {step.duration}</p>
      </CardHeader>

      <CardContent className="grid md:grid-cols-2 gap-4">
        {/* 배울 스킬 */}
        <div>
          <h4 className="font-semibold text-foreground mb-2 text-sm">
            🎯 배울 스킬
          </h4>
          <div className="flex flex-wrap gap-2">
            {step.skills.map((skill, index) => (
              <span
                key={index}
                className="text-xs px-2 py-1 bg-white border border-gray-200 rounded"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* 추천 자원 */}
        <div>
          <h4 className="font-semibold text-foreground mb-2 text-sm">
            📖 추천 학습 자원
          </h4>
          <ul className="space-y-1">
            {step.resources.map((resource, index) => (
              <li key={index} className="text-sm flex items-start gap-2">
                <span className="text-text-tertiary">
                  {resource.type === "course" && "🎓"}
                  {resource.type === "book" && "📚"}
                  {resource.type === "certificate" && "📜"}
                  {resource.type === "portfolio" && "💼"}
                </span>
                <span className="text-text-secondary">
                  {resource.title}
                  {resource.isFree ? (
                    <span className="text-green-600 text-xs ml-1">(무료)</span>
                  ) : (
                    resource.estimatedCost && (
                      <span className="text-text-tertiary text-xs ml-1">
                        ({resource.estimatedCost})
                      </span>
                    )
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
