"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { useSurveyStore } from "@/store/surveyStore";
import { surveyQuestions, categoryInfo } from "@/data/surveyQuestions";
import { SurveyCategory } from "@/types/survey";
import Link from "next/link";

/**
 * 본 설문 컴포넌트
 *
 * 비유: '종합 건강검진'과 같아요.
 * 24개의 질문을 하나씩 보여주고,
 * 다양한 이론(Holland, Big Five)을 기반으로
 * 사용자의 성향을 분석합니다.
 */
export default function MainSurvey() {
  // Zustand 스토어에서 필요한 상태와 함수 가져오기
  const {
    currentQuestionIndex,
    setQuestionIndex,
    setResponse,
    getResponse,
    setStep,
  } = useSurveyStore();

  // 현재 질문
  const currentQuestion = surveyQuestions[currentQuestionIndex];

  // 총 질문 수
  const totalQuestions = surveyQuestions.length;

  // 진행률 (0~100)
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  // 현재 질문에 대한 답변
  const currentAnswer = getResponse(currentQuestion.id);

  // 답변 선택 시
  const handleAnswer = (value: string) => {
    setResponse(currentQuestion.id, parseInt(value));
  };

  // 다음 질문으로
  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setQuestionIndex(currentQuestionIndex + 1);
    } else {
      // 마지막 질문이면 분석 화면으로 이동
      setStep("analyzing");
    }
  };

  // 이전 질문으로
  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setQuestionIndex(currentQuestionIndex - 1);
    } else {
      // 첫 번째 질문이면 사전 정보 입력으로 돌아가기
      setStep("preSurvey");
    }
  };

  // 카테고리 한글 이름과 색상
  // categoryInfo에서 가져오므로 모든 카테고리(Holland, Big Five 포함)에 대응
  const getCategoryInfo = (category: SurveyCategory) => {
    return categoryInfo[category] || { name: category, color: "#3182F6" };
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
            {currentQuestionIndex + 1}/{totalQuestions}
          </span>
        </nav>
      </header>

      {/* 진행률 바 */}
      <div className="w-full">
        <Progress value={progress} className="h-1 rounded-none" />
      </div>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-lg w-full">
          {/* 카테고리 뱃지 - 각 카테고리별 색상 적용 */}
          <div className="text-center mb-2">
            <span
              className="inline-block px-3 py-1 text-xs font-medium rounded-full"
              style={{
                backgroundColor: `${getCategoryInfo(currentQuestion.category).color}20`,
                color: getCategoryInfo(currentQuestion.category).color
              }}
            >
              {getCategoryInfo(currentQuestion.category).name}
            </span>
          </div>

          {/* 질문 */}
          <h2 className="text-xl md:text-2xl font-bold text-foreground text-center mb-8 leading-relaxed">
            {currentQuestion.question}
          </h2>

          {/* 선택지 */}
          <RadioGroup
            value={currentAnswer?.toString() || ""}
            onValueChange={handleAnswer}
            className="space-y-3"
          >
            {currentQuestion.options.map((option) => (
              <Label
                key={option.value}
                htmlFor={`option-${option.value}`}
                className="cursor-pointer block"
              >
                <Card
                  className={`border transition-all ${
                    currentAnswer === option.value
                      ? "border-primary bg-primary-light shadow-sm"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <RadioGroupItem
                      value={option.value.toString()}
                      id={`option-${option.value}`}
                    />
                    <span className="text-foreground">{option.label}</span>
                  </CardContent>
                </Card>
              </Label>
            ))}
          </RadioGroup>
        </div>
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
            disabled={currentAnswer === undefined}
            className="flex-1 py-6 rounded-xl"
          >
            {currentQuestionIndex === totalQuestions - 1 ? "결과 보기" : "다음"}
          </Button>
        </div>
      </footer>
    </div>
  );
}
