// src/features/cta-footer/index.tsx
// CTA 召唤区 + 页脚
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** 页脚链接分组 */
const footerLinks = [
  {
    group: "Product",
    links: ["Grammar Checker", "Plagiarism Checker", "Essay Checker", "AI Writing"],
  },
  {
    group: "Company",
    links: ["About", "Blog", "Press", "Careers", "Affiliates"],
  },
  {
    group: "Resources",
    links: ["Support", "FAQ", "Sitemap", "Accessibility"],
  },
  {
    group: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "CA Notice"],
  },
];

/** CTA 底部区域 */
export function CtaSection() {
  return (
    <section
      className={cn(
        "relative overflow-hidden py-24",
        "bg-gradient-to-br from-[#15A868] to-[#0d8a52]",
      )}
      aria-labelledby="cta-heading"
    >
      {/* 装饰圆圈 */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 right-0 size-[500px] translate-x-1/3 -translate-y-1/3 rounded-full bg-white/10" />
        <div className="absolute bottom-0 left-0 size-[300px] -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10" />
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 text-center">
        <h2
          id="cta-heading"
          className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
        >
          Start writing with confidence today
        </h2>
        <p className="text-lg text-white/80">
          Join 40 million people who use Grammarly to make their writing clear,
          effective, and mistake-free.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            variant="google"
            size="lg"
            className="bg-white text-gray-800 hover:bg-gray-50"
          >
            Get Grammarly — It&apos;s free
          </Button>
        </div>
      </div>
    </section>
  );
}

/** 页脚 */
export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
          {/* Brand 列 */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-full bg-[#15A868]">
                <span className="text-sm font-bold text-white">G</span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                grammarly
              </span>
            </div>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Improve your writing with AI assistance. Available everywhere you write.
            </p>
          </div>

          {/* 链接组 */}
          {footerLinks.map((group) => (
            <div key={group.group}>
              <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
                {group.group}
              </h3>
              <ul className="flex flex-col gap-3" role="list">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className={cn(
                        "text-sm text-gray-500 transition-colors hover:text-[#15A868]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15A868]",
                        "dark:text-gray-400 dark:hover:text-[#4ade80]",
                      )}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 底部版权 */}
        <div className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-800">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Grammarly Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
