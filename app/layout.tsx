import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JavaScript Quest",
  description: "JavaScript基礎をゲーム感覚で学べる、初学者向けの4択クイズアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
