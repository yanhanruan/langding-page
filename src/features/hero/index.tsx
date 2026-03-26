// src/features/hero/index.tsx
// Hero 区域：主标题 + CTA + 交互式预览卡片
"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** 打字机效果文字列表 */
const TYPEWRITER_TEXTS = [
  "Write an intro for my project proposal",
  "Improve the tone of this email",
  "Fix grammar in my report",
  "Make this sentence more concise",
];

/** 预览卡片文字内容 */
const PREVIEW_TEXT =
  "The market is ready for innovation like never before, and one of the key drivers of this change is the rise of artificial intelligence. AI has already transformed the way we live and work, and its potential is only just starting to be realized. From chatbots and virtual assistants to self-driving cars and personalized marketing, the possibilities are endless. As businesses start to embrace AI";

/** Google 图标 */
function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

/** 文档预览卡片 */
function DocumentPreview({ typedText }: { typedText: string }) {
  return (
    <div
      className={cn(
        "relative w-full max-w-md overflow-hidden rounded-2xl",
        "border border-gray-200/80 bg-white shadow-2xl",
        "dark:border-gray-700/80 dark:bg-gray-900",
      )}
      aria-label="文档编辑器预览"
    >
      {/* Word 标题栏 */}
      <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3 dark:border-gray-800">
        <div className="flex size-7 items-center justify-center rounded bg-[#2B579A]">
          <span className="text-xs font-bold text-white">W</span>
        </div>
        <div className="flex gap-1">
          {["File", "Home", "Insert"].map((item) => (
            <span
              key={item}
              className="rounded px-2 py-0.5 text-xs text-gray-500 dark:text-gray-400"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 文档内容 */}
      <div className="p-5">
        <p className="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {PREVIEW_TEXT}
          <span className="animate-pulse text-[#15A868]">|</span>
        </p>

        {/* AI 输入框 */}
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl border-2 border-[#15A868] px-4 py-3",
            "bg-white shadow-md dark:bg-gray-800",
          )}
        >
          <span className="flex-1 text-sm text-[#15A868]">
            {typedText}
            <span className="animate-pulse">|</span>
          </span>
          <button
            className="rounded-full p-1.5 text-[#15A868] transition-colors hover:bg-[#15A868]/10"
            aria-label="发送"
          >
            <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </div>

        {/* Grammarly Logo 徽标 */}
        <div className="mt-3 flex justify-end">
          <div className="flex size-8 items-center justify-center rounded-full bg-[#15A868]">
            <span className="text-xs font-bold text-white">G</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 打字机 Hook */
function useTypewriter(texts: string[], speed = 60, pause = 2000) {
  const [displayText, setDisplayText] = React.useState("");
  const [textIndex, setTextIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const currentText = texts[textIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), pause);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(currentText.slice(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setTextIndex((i) => (i + 1) % texts.length);
          }
        }
      },
      isDeleting ? speed / 2 : speed,
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, speed, pause]);

  return displayText;
}

/** 统计数字项 */
const statItems = [
  { value: "50,000+", label: "Organizations" },
  { value: "40M+", label: "People" },
  { value: "#1", label: "AI Writing Tool" },
];

export function Hero() {
  const typedText = useTypewriter(TYPEWRITER_TEXTS);

  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
      aria-labelledby="hero-heading"
    >
      {/* 背景装饰 */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 right-0 h-[600px] w-[600px] translate-x-1/2 rounded-full bg-[#15A868]/5 blur-3xl dark:bg-[#15A868]/10" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-blue-500/5 blur-3xl dark:bg-blue-500/10" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-20 lg:flex-row lg:justify-between lg:py-32">
        {/* 左侧文案 */}
        <div className="flex max-w-xl flex-col gap-8">
          {/* 主标题 */}
          <h1
            id="hero-heading"
            className={cn(
              "text-5xl font-extrabold leading-[1.1] tracking-tight text-gray-900",
              "sm:text-6xl lg:text-7xl dark:text-white",
            )}
          >
            You think big.{" "}
            <br />
            We&apos;ll take care{" "}
            <br />
            of the details.
          </h1>

          {/* 副标题 */}
          <p className="text-lg leading-relaxed text-gray-600 sm:text-xl dark:text-gray-300">
            Work with an AI partner that helps turn your thoughts into writing
            that&apos;s clear, credible, and impossible to ignore.
          </p>

          {/* CTA 按钮组 */}
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="lg">
              Sign up
              <span className="text-sm font-normal opacity-80">It&apos;s free →</span>
            </Button>
            <Button variant="google" size="lg" className="gap-3">
              <GoogleIcon />
              Sign up with Google
            </Button>
          </div>

          {/* 免责声明 */}
          <p className="text-xs text-gray-500 dark:text-gray-400">
            By signing up, you agree to the{" "}
            <a href="#" className="text-[#15A868] underline-offset-2 hover:underline">
              Terms and Conditions
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#15A868] underline-offset-2 hover:underline">
              Privacy Policy
            </a>
            . California residents, see our{" "}
            <a href="#" className="text-[#15A868] underline-offset-2 hover:underline">
              CA Notice at Collection
            </a>
            .
          </p>
        </div>

        {/* 右侧预览卡片 */}
        <div className="flex w-full justify-center lg:w-auto lg:justify-end">
          <DocumentPreview typedText={typedText} />
        </div>
      </div>

      {/* 底部信任背书 */}
      <div
        className={cn(
          "absolute right-0 bottom-8 left-0",
          "flex flex-col items-center gap-6",
        )}
      >
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Trusted by 50,000 organizations and 40 million people
        </p>
        <div className="flex flex-wrap justify-center gap-8 opacity-40 grayscale">
          {["Cisco", "Databricks", "Expedia", "Zoom", "Dell"].map((brand) => (
            <span
              key={brand}
              className="text-sm font-semibold tracking-wider text-gray-800 dark:text-gray-200"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
