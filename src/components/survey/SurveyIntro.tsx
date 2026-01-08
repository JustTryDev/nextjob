"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSurveyStore } from "@/store/surveyStore";
import Link from "next/link";

/**
 * 설문 시작 안내 화면
 *
 * 비유: '대기실'과 같아요.
 * 설문을 시작하기 전에 어떤 내용인지 안내하고,
 * 준비가 되면 시작 버튼을 누르게 합니다.
 */
export default function SurveyIntro() {
  // 다음 단계로 이동하는 함수 가져오기
  const setStep = useSurveyStore((state) => state.setStep);

  // 시작 버튼 클릭 시 실행
  const handleStart = () => {
    setStep("preSurvey"); // 사전 정보 입력 단계로 이동
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 헤더 */}
      <header className="border-b border-border">
        <nav className="max-w-3xl mx-auto px-6 h-16 flex items-center">
          <Link href="/" className="text-xl font-bold text-foreground">
            넥스트잡
          </Link>
        </nav>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-lg w-full">
          {/* 제목 */}
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              나에게 맞는 직업 찾기
            </h1>
            <p className="text-text-secondary">
              간단한 설문으로 AI가 분석한 맞춤 직업을 추천받으세요
            </p>
          </div>

          {/* 안내 카드들 */}
          <div className="space-y-4 mb-8">
            <Card className="border-border">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    기본 정보 입력
                  </h3>
                  <p className="text-sm text-text-secondary">
                    MBTI, 나이, 현재 상태 등 간단한 정보를 입력해요
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    성향 설문 (24문항)
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Holland 직업흥미, Big Five 성격, AI 적응력 등을 파악해요
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    AI 분석 결과 확인
                  </h3>
                  <p className="text-sm text-text-secondary">
                    맞춤 직업 추천, 로드맵, AI 대체율 분석을 받아요
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 예상 소요 시간 */}
          <p className="text-center text-sm text-text-tertiary mb-6">
            예상 소요 시간: 약 5분
          </p>

          {/* 시작 버튼 */}
          <Button
            onClick={handleStart}
            size="lg"
            className="w-full py-6 text-lg rounded-2xl"
          >
            설문 시작하기
          </Button>
        </div>
      </main>
    </div>
  );
}
