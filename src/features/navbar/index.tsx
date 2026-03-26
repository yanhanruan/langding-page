// src/features/navbar/index.tsx
// 导航栏：响应式，支持暗黑模式
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** 导航链接类型 */
interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

const navItems: NavItem[] = [
  { label: "Product", href: "#", hasDropdown: true },
  { label: "Work", href: "#", hasDropdown: true },
  { label: "Education", href: "#", hasDropdown: true },
  { label: "Pricing", href: "#" },
  { label: "Resources", href: "#", hasDropdown: true },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-shadow duration-300",
        "bg-white/95 backdrop-blur-md dark:bg-gray-950/95",
        scrolled && "shadow-sm",
      )}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3"
        aria-label="主导航"
      >
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 focus-visible:outline-none"
          aria-label="Grammarly 首页"
        >
          {/* G Logo SVG */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="16" fill="#15A868" />
            <path
              d="M16 7C11.03 7 7 11.03 7 16s4.03 9 9 9c4.3 0 7.9-3.03 8.77-7.07H16v-2.86h11.93c.07.62.07.88.07 1.43C28 21.97 22.63 27 16 27 9.37 27 4 21.63 4 15 4 8.37 9.37 3 16 3c3.6 0 6.83 1.5 9.17 3.9l-2.1 1.97A8.96 8.96 0 0016 6z"
              fill="white"
            />
          </svg>
          <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
            grammarly
          </span>
        </a>

        {/* 中间导航链接 */}
        <ul className="hidden items-center gap-1 lg:flex" role="list">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={cn(
                  "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium",
                  "text-gray-700 transition-colors hover:text-[#15A868]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15A868]",
                  "dark:text-gray-300 dark:hover:text-[#4ade80]",
                )}
              >
                {item.label}
                {item.hasDropdown && (
                  <svg
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* 右侧操作区 */}
        <div className="flex items-center gap-2">
          <a
            href="#"
            className={cn(
              "hidden text-sm font-semibold text-gray-700 transition-colors hover:text-[#15A868]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15A868] focus-visible:ring-offset-2",
              "dark:text-gray-200 dark:hover:text-[#4ade80] lg:block",
            )}
          >
            Contact Sales
          </a>
          <Button variant="ghost" size="sm">
            Log in
          </Button>
          <Button variant="primary" size="sm" className="hidden sm:inline-flex">
            Get Grammarly
            <span className="text-xs font-normal opacity-80">It&apos;s free</span>
          </Button>
        </div>
      </nav>
    </header>
  );
}
