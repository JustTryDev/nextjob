import type { Metadata } from "next";
import "./globals.css";

// 메타데이터 설정
export const metadata: Metadata = {
  title: "넥스트잡 - AI 시대 맞춤 직업 추천",
  description: "AI 시대에 나에게 맞는 직업을 찾고, 대체되지 않는 커리어를 설계하세요.",
  keywords: ["직업 추천", "AI 대체", "커리어", "진로 상담", "적성 검사"],
};

/**
 * 루트 레이아웃 컴포넌트
 *
 * 비유: 집의 '기초 공사'와 같아요.
 * 모든 페이지가 이 레이아웃을 공유합니다.
 * - <html>: 집 전체
 * - <head>: 집의 지붕 (메타 정보)
 * - <body>: 집의 내부 공간 (실제 콘텐츠)
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard 폰트 CDN */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
