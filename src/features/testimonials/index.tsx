// src/features/testimonials/index.tsx
// 用户评价区域：展示真实用户反馈
import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

/** 评价数据类型 */
interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  avatarColor: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Grammarly has completely transformed the way our team communicates with clients. The AI suggestions are incredibly accurate and save us hours every week.",
    author: "Sarah Chen",
    role: "Director of Communications",
    company: "Cisco",
    rating: 5,
    avatarColor: "#6366f1",
    initials: "SC",
  },
  {
    id: 2,
    quote:
      "As a non-native English speaker, Grammarly gives me the confidence to write professional emails and documents without second-guessing myself.",
    author: "Marco Rossi",
    role: "Senior Product Manager",
    company: "Databricks",
    rating: 5,
    avatarColor: "#f59e0b",
    initials: "MR",
  },
  {
    id: 3,
    quote:
      "The tone detection feature alone is worth it. I can write in a friendly tone for support tickets and a formal tone for executive reports — seamlessly.",
    author: "Aisha Johnson",
    role: "Customer Success Lead",
    company: "Zoom",
    rating: 5,
    avatarColor: "#ec4899",
    initials: "AJ",
  },
  {
    id: 4,
    quote:
      "We rolled out Grammarly Business across 2,000 employees and saw a measurable improvement in external communication quality within the first month.",
    author: "David Park",
    role: "VP of Engineering",
    company: "Expedia",
    rating: 5,
    avatarColor: "#14b8a6",
    initials: "DP",
  },
];

/** 星级评分 */
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`评分 ${rating} 星`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={cn(
            "size-4",
            i < rating ? "text-[#15A868]" : "text-gray-300 dark:text-gray-600",
          )}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/** 单条评价卡片 */
function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article
      className={cn(
        "flex flex-col gap-5 rounded-2xl p-6",
        "border border-gray-200 bg-white",
        "transition-shadow duration-300 hover:shadow-md",
        "dark:border-gray-700 dark:bg-gray-900",
      )}
    >
      <StarRating rating={testimonial.rating} />
      <blockquote>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>
      <footer className="flex items-center gap-3">
        {/* 头像 */}
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
          style={{ backgroundColor: testimonial.avatarColor }}
          aria-hidden="true"
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {testimonial.author}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </footer>
    </article>
  );
}

export function Testimonials() {
  return (
    <section
      className="bg-gray-50 py-24 dark:bg-gray-950"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* 标题 */}
        <div className="mb-16 flex flex-col items-center gap-4 text-center">
          <Badge variant="secondary">用户评价</Badge>
          <h2
            id="testimonials-heading"
            className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white"
          >
            Loved by millions of writers
          </h2>
        </div>

        {/* 评价网格 */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
