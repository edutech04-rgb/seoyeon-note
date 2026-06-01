import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "김서연의 오답노트 🦅",
  description: "AI 기반 중학교 유사 문제 생성기",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
