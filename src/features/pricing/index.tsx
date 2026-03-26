// src/features/pricing/index.tsx
// 定价区域：展示不同计划
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/** 定价卡变体 */
const pricingCardVariants = cva(
  "relative flex flex-col gap-6 rounded-2xl p-8 transition-all duration-300",
  {
    variants: {
      featured: {
        true: "border-2 border-[#15A868] bg-[#15A868] text-white shadow-xl shadow-[#15A868]/20",
        false:
          "border border-gray-200 bg-white hover:border-[#15A868]/50 hover:shadow-md dark:border-gray-700 dark:bg-gray-900",
      },
    },
    defaultVariants: { featured: false },
  },
);

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  featured: boolean;
  badge?: string;
}

const plans: PricingPlan[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with essential writing feedback.",
    features: [
      "Grammar, spelling & punctuation",
      "Conciseness suggestions",
      "Tone detection",
      "Works in 500+ apps",
    ],
    cta: "Get started free",
    featured: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    description: "For individuals who want advanced writing assistance.",
    features: [
      "Everything in Free",
      "Advanced clarity rewrites",
      "Generative AI features",
      "Plagiarism detection",
      "Full-sentence rewrites",
      "Priority support",
    ],
    cta: "Start free trial",
    featured: true,
    badge: "Most popular",
  },
  {
    name: "Business",
    price: "$15",
    period: "per member / month",
    description: "For teams who want to scale quality writing.",
    features: [
      "Everything in Pro",
      "Team style guides",
      "Analytics dashboard",
      "SSO & admin controls",
      "SAML authentication",
      "Dedicated support",
    ],
    cta: "Start free trial",
    featured: false,
  },
];

/** 对勾图标 */
function CheckIcon({ featured }: { featured: boolean }) {
  return (
    <svg
      className={cn("mt-0.5 size-4 shrink-0", featured ? "text-white" : "text-[#15A868]")}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

/** 单个定价卡 */
function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <article className={pricingCardVariants({ featured: plan.featured })}>
      {/* 热门标签 */}
      {plan.badge && (
        <span
          className={cn(
            "absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold",
            "bg-gray-900 text-white dark:bg-white dark:text-gray-900",
          )}
        >
          {plan.badge}
        </span>
      )}

      <div>
        <h3
          className={cn(
            "text-lg font-bold",
            plan.featured ? "text-white" : "text-gray-900 dark:text-white",
          )}
        >
          {plan.name}
        </h3>
        <div className="mt-2 flex items-baseline gap-1">
          <span
            className={cn(
              "text-4xl font-extrabold",
              plan.featured ? "text-white" : "text-gray-900 dark:text-white",
            )}
          >
            {plan.price}
          </span>
          <span
            className={cn(
              "text-sm",
              plan.featured ? "text-white/80" : "text-gray-500 dark:text-gray-400",
            )}
          >
            /{plan.period}
          </span>
        </div>
        <p
          className={cn(
            "mt-2 text-sm",
            plan.featured ? "text-white/80" : "text-gray-600 dark:text-gray-300",
          )}
        >
          {plan.description}
        </p>
      </div>

      {/* CTA */}
      <Button
        variant={plan.featured ? "outline" : "primary"}
        size="md"
        className={cn(
          "w-full",
          plan.featured &&
            "border-white text-white hover:bg-white hover:text-[#15A868] dark:border-white dark:text-white",
        )}
      >
        {plan.cta}
      </Button>

      {/* 功能列表 */}
      <ul className="flex flex-col gap-3" role="list">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <CheckIcon featured={plan.featured} />
            <span
              className={cn(
                "text-sm",
                plan.featured ? "text-white/90" : "text-gray-700 dark:text-gray-300",
              )}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Pricing() {
  return (
    <section
      className="mx-auto max-w-7xl px-6 py-24"
      aria-labelledby="pricing-heading"
    >
      <div className="mb-16 flex flex-col items-center gap-4 text-center">
        <Badge variant="default">定价方案</Badge>
        <h2
          id="pricing-heading"
          className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white"
        >
          Simple, transparent pricing
        </h2>
        <p className="max-w-xl text-lg text-gray-600 dark:text-gray-300">
          Start for free. Upgrade when you need more.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-6 sm:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} />
        ))}
      </div>
    </section>
  );
}
