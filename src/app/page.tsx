import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * 랜딩 페이지 (홈페이지)
 *
 * 비유: 가게의 '쇼윈도'와 같아요.
 * 손님(사용자)이 처음 보는 화면으로,
 * 서비스가 무엇인지 한눈에 보여주고
 * "들어와보세요!"라고 초대하는 역할을 합니다.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* 헤더 네비게이션 */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-foreground">
            넥스트잡
          </Link>
          <Link href="/survey">
            <Button variant="ghost" size="sm">
              시작하기
            </Button>
          </Link>
        </nav>
      </header>

      {/* 히어로 섹션 */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          {/* 뱃지 */}
          <Badge variant="secondary" className="mb-6">
            AI가 분석하는 나만의 커리어
          </Badge>

          {/* 메인 타이틀 */}
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
            AI 시대,<br />
            <span className="text-primary">나에게 맞는 직업</span>을<br />
            찾아드립니다
          </h1>

          {/* 서브 타이틀 */}
          <p className="text-lg text-text-secondary mb-10 max-w-xl mx-auto">
            5분 설문으로 나의 성향을 분석하고,
            AI 시대에도 대체되지 않는 커리어 로드맵을 받아보세요.
          </p>

          {/* CTA 버튼 */}
          <Link href="/survey">
            <Button size="lg" className="px-8 py-6 text-lg rounded-2xl">
              무료로 진단받기
            </Button>
          </Link>

          {/* 부가 정보 */}
          <p className="text-sm text-text-tertiary mt-4">
            회원가입 없이 바로 시작 · 약 5분 소요
          </p>
        </div>
      </section>

      {/* 서비스 소개 섹션 */}
      <section className="py-20 px-6 bg-bg-secondary">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            이런 분들에게 추천해요
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* 카드 1 */}
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">🤔</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  진로가 고민인 분
                </h3>
                <p className="text-text-secondary">
                  어떤 직업을 선택해야 할지 막막하신 분들을 위해
                  데이터 기반 맞춤 추천을 제공합니다.
                </p>
              </CardContent>
            </Card>

            {/* 카드 2 */}
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  AI가 걱정인 분
                </h3>
                <p className="text-text-secondary">
                  내 직업이 AI에 대체될까 불안하신 분들에게
                  구체적인 생존 전략을 알려드립니다.
                </p>
              </CardContent>
            </Card>

            {/* 카드 3 */}
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  성장하고 싶은 분
                </h3>
                <p className="text-text-secondary">
                  커리어 전환이나 업스킬링을 원하시는 분들에게
                  단계별 로드맵을 제공합니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 프로세스 섹션 */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            어떻게 진행되나요?
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {/* 단계 1 */}
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-light text-primary font-bold flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold text-foreground mb-2">기본 정보 입력</h3>
              <p className="text-sm text-text-secondary">
                MBTI, 나이, 현재 상태 등 간단한 정보를 입력해요
              </p>
            </div>

            {/* 단계 2 */}
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-light text-primary font-bold flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold text-foreground mb-2">성향 설문</h3>
              <p className="text-sm text-text-secondary">
                15개 질문으로 나의 성향과 강점을 파악해요
              </p>
            </div>

            {/* 단계 3 */}
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-light text-primary font-bold flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold text-foreground mb-2">AI 분석</h3>
              <p className="text-sm text-text-secondary">
                AI가 나에게 맞는 직업을 분석하고 추천해요
              </p>
            </div>

            {/* 단계 4 */}
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-light text-primary font-bold flex items-center justify-center mx-auto mb-4">
                4
              </div>
              <h3 className="font-semibold text-foreground mb-2">로드맵 제공</h3>
              <p className="text-sm text-text-secondary">
                선택한 직업의 학습 경로와 생존 전략을 받아요
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 결과 미리보기 섹션 */}
      <section className="py-20 px-6 bg-bg-secondary">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-4">
            이런 결과를 받아볼 수 있어요
          </h2>
          <p className="text-center text-text-secondary mb-12">
            설문 완료 후 제공되는 분석 결과 예시입니다
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* 결과 카드 1 */}
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <Badge className="mb-4 bg-primary-light text-primary border-0">
                  맞춤 직업 추천
                </Badge>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  나의 성향에 맞는 직업 TOP 5
                </h3>
                <ul className="space-y-2 text-text-secondary">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 직업별 상세 설명
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 예상 연봉 범위
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 진입 난이도
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 성장 전망
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* 결과 카드 2 */}
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <Badge className="mb-4 bg-primary-light text-primary border-0">
                  AI 대체 분석
                </Badge>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  AI 대체 가능성 & 생존 전략
                </h3>
                <ul className="space-y-2 text-text-secondary">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> AI 대체 확률 (%)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 대체 가능한 업무
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 인간만의 강점
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 구체적 생존 전략
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* 결과 카드 3 */}
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <Badge className="mb-4 bg-primary-light text-primary border-0">
                  커리어 로드맵
                </Badge>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  단계별 학습 경로
                </h3>
                <ul className="space-y-2 text-text-secondary">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 필요한 스킬 목록
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 추천 강의/도서
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 필요 자격증
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 예상 소요 기간
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* 결과 카드 4 */}
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8">
                <Badge className="mb-4 bg-primary-light text-primary border-0">
                  AI 협업 가이드
                </Badge>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  AI와 함께 성장하는 방법
                </h3>
                <ul className="space-y-2 text-text-secondary">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 활용할 AI 도구
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 자동화 가능 업무
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 생산성 향상 팁
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">•</span> 차별화 전략
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 최종 CTA 섹션 */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            AI 시대, 나만의 커리어를 설계하세요
          </h2>
          <p className="text-text-secondary mb-8">
            지금 바로 무료로 시작할 수 있습니다.
          </p>
          <Link href="/survey">
            <Button size="lg" className="px-8 py-6 text-lg rounded-2xl">
              무료로 진단받기
            </Button>
          </Link>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto text-center text-sm text-text-tertiary">
          <p>© 2024 넥스트잡. 모든 권리 보유.</p>
          <p className="mt-2">
            본 서비스의 결과는 참고용이며, 절대적인 기준이 아닙니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
