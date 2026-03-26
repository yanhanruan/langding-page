// src/app/layout.tsx
// 根布局：全局字体 + 暗黑模式支持
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grammarly – AI Writing Assistance",
  description:
    "Work with an AI partner that helps turn your thoughts into writing that's clear, credible, and impossible to ignore.",
  keywords: ["grammar", "writing", "AI", "spell check", "proofreading"],
  openGraph: {
    title: "Grammarly – AI Writing Assistance",
    description:
      "Work with an AI partner that helps turn your thoughts into writing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
