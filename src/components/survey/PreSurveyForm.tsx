"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { useSurveyStore } from "@/store/surveyStore";
import {
  mbtiOptions,
  bloodTypeOptions,
  ageGroupOptions,
  currentStatusOptions,
} from "@/data/surveyQuestions";
import Link from "next/link";
import type { MBTIType, BloodType, AgeGroup, CurrentStatus } from "@/types/survey";

/**
 * 사전 정보 입력 폼
 *
 * 비유: '접수처'와 같아요.
 * 본격적인 설문 전에 기본 정보를 먼저 받는 곳입니다.
 * - MBTI (선택)
 * - 혈액형 (선택)
 * - 나이대 (필수)
 * - 현재 상태 (필수)
 */
export default function PreSurveyForm() {
  // Zustand 스토어에서 필요한 함수들 가져오기
  const { preSurveyInfo, setPreSurveyInfo, setStep } = useSurveyStore();

  // 현재 보고 있는 질문 인덱스 (0: 나이, 1: 상태, 2: MBTI, 3: 혈액형)
  const [currentIndex, setCurrentIndex] = useState(0);

  // 총 질문 수
  const totalQuestions = 4;

  // 진행률 계산 (0~100)
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  // 다음으로 이동
  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // 마지막 질문이면 본 설문으로 이동
      setStep("mainSurvey");
    }
  };

  // 이전으로 이동
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      // 첫 번째 질문이면 인트로로 돌아가기
      setStep("intro");
    }
  };

  // 현재 질문에 답변했는지 확인
  const isCurrentAnswered = () => {
    switch (currentIndex) {
      case 0:
        return !!preSurveyInfo.ageGroup;
      case 1:
        return !!preSurveyInfo.currentStatus;
      case 2:
        return true; // MBTI는 선택사항
      case 3:
        return true; // 혈액형은 선택사항
      default:
        return false;
    }
  };

  // 현재 질문 렌더링
  const renderQuestion = () => {
    switch (currentIndex) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-foreground mb-2">
                나이대를 선택해주세요
              </h2>
              <p className="text-text-secondary text-sm">
                맞춤형 직업 추천을 위해 필요해요
              </p>
            </div>

            <RadioGroup
              value={preSurveyInfo.ageGroup || ""}
              onValueChange={(value) =>
                setPreSurveyInfo({ ageGroup: value as AgeGroup })
              }
              className="space-y-3"
            >
              {ageGroupOptions.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={option.value}
                  className="cursor-pointer"
                >
                  <Card
                    className={`border transition-colors ${
                      preSurveyInfo.ageGroup === option.value
                        ? "border-primary bg-primary-light"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <CardContent className="p-4 flex items-center gap-3">
                      <RadioGroupItem value={option.value} id={option.value} />
                      <span className="text-foreground">{option.label}</span>
                    </CardContent>
                  </Card>
                </Label>
              ))}
            </RadioGroup>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-foreground mb-2">
                현재 상태를 선택해주세요
              </h2>
              <p className="text-text-secondary text-sm">
                상황에 맞는 로드맵을 제공해드려요
              </p>
            </div>

            <RadioGroup
              value={preSurveyInfo.currentStatus || ""}
              onValueChange={(value) =>
                setPreSurveyInfo({ currentStatus: value as CurrentStatus })
              }
              className="space-y-3"
            >
              {currentStatusOptions.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={`status-${option.value}`}
                  className="cursor-pointer"
                >
                  <Card
                    className={`border transition-colors ${
                      preSurveyInfo.currentStatus === option.value
                        ? "border-primary bg-primary-light"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <CardContent className="p-4 flex items-center gap-3">
                      <RadioGroupItem
                        value={option.value}
                        id={`status-${option.value}`}
                      />
                      <span className="text-foreground">{option.label}</span>
                    </CardContent>
                  </Card>
                </Label>
              ))}
            </RadioGroup>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-foreground mb-2">
                MBTI를 알고 계신가요?
              </h2>
              <p className="text-text-secondary text-sm">
                선택사항이에요. 모르면 건너뛰어도 괜찮아요
              </p>
            </div>

            <RadioGroup
              value={preSurveyInfo.mbti || ""}
              onValueChange={(value) =>
                setPreSurveyInfo({ mbti: value as MBTIType })
              }
              className="grid grid-cols-4 gap-2"
            >
              {mbtiOptions.map((mbti) => (
                <Label key={mbti} htmlFor={mbti} className="cursor-pointer">
                  <Card
                    className={`border transition-colors ${
                      preSurveyInfo.mbti === mbti
                        ? "border-primary bg-primary-light"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <CardContent className="p-3 flex items-center justify-center">
                      <RadioGroupItem
                        value={mbti}
                        id={mbti}
                        className="sr-only"
                      />
                      <span className="text-sm font-medium text-foreground">
                        {mbti}
                      </span>
                    </CardContent>
                  </Card>
                </Label>
              ))}
            </RadioGroup>

            <Button
              variant="ghost"
              onClick={() => setPreSurveyInfo({ mbti: undefined })}
              className="w-full text-text-secondary"
            >
              모르겠어요 / 건너뛰기
            </Button>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-foreground mb-2">
                혈액형을 선택해주세요
              </h2>
              <p className="text-text-secondary text-sm">
                선택사항이에요. 재미로 참고해볼게요
              </p>
            </div>

            <RadioGroup
              value={preSurveyInfo.bloodType || ""}
              onValueChange={(value) =>
                setPreSurveyInfo({ bloodType: value as BloodType })
              }
              className="grid grid-cols-2 gap-3"
            >
              {bloodTypeOptions.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={`blood-${option.value}`}
                  className="cursor-pointer"
                >
                  <Card
                    className={`border transition-colors ${
                      preSurveyInfo.bloodType === option.value
                        ? "border-primary bg-primary-light"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <CardContent className="p-4 flex items-center justify-center gap-2">
                      <RadioGroupItem
                        value={option.value}
                        id={`blood-${option.value}`}
                        className="sr-only"
                      />
                      <span className="text-lg font-medium text-foreground">
                        {option.label}
                      </span>
                    </CardContent>
                  </Card>
                </Label>
              ))}
            </RadioGroup>

            <Button
              variant="ghost"
              onClick={() => setPreSurveyInfo({ bloodType: undefined })}
              className="w-full text-text-secondary"
            >
              모르겠어요 / 건너뛰기
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 헤더 */}
      <header className="border-b border-border">
        <nav className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-foreground">
            넥스트잡
          </Link>
          <span className="text-sm text-text-secondary">
            기본 정보 {currentIndex + 1}/{totalQuestions}
          </span>
        </nav>
      </header>

      {/* 진행률 바 */}
      <div className="w-full">
        <Progress value={progress} className="h-1 rounded-none" />
      </div>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-md w-full">{renderQuestion()}</div>
      </main>

      {/* 하단 네비게이션 */}
      <footer className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-4 flex gap-3">
          <Button
            variant="outline"
            onClick={handlePrev}
            className="flex-1 py-6 rounded-xl"
          >
            이전
          </Button>
          <Button
            onClick={handleNext}
            disabled={!isCurrentAnswered()}
            className="flex-1 py-6 rounded-xl"
          >
            {currentIndex === totalQuestions - 1 ? "설문 시작" : "다음"}
          </Button>
        </div>
      </footer>
    </div>
  );
}
