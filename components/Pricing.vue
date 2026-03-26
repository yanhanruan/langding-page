<script setup lang="ts">
import { cva } from 'class-variance-authority'
import { cn } from '@/utils'
import UiButton from './UiButton.vue'
import UiBadge from './UiBadge.vue'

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
  }
)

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
]
</script>

<template>
  <section
    class="mx-auto max-w-7xl px-6 py-24"
    aria-labelledby="pricing-heading"
  >
    <div class="mb-16 flex flex-col items-center gap-4 text-center">
      <UiBadge variant="default">定价方案</UiBadge>
      <h2
        id="pricing-heading"
        class="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white"
      >
        Simple, transparent pricing
      </h2>
      <p class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
        Start for free. Upgrade when you need more.
      </p>
    </div>

    <div class="mx-auto grid max-w-5xl grid-cols-1 items-start gap-6 sm:grid-cols-3">
      <article
        v-for="plan in plans"
        :key="plan.name"
        :class="pricingCardVariants({ featured: plan.featured })"
      >
        <!-- 热门标签 -->
        <span
          v-if="plan.badge"
          :class="cn(
            'absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold',
            'bg-gray-900 text-white dark:bg-white dark:text-gray-900',
          )"
        >
          {{ plan.badge }}
        </span>

        <div>
          <h3
            :class="cn(
              'text-lg font-bold',
              plan.featured ? 'text-white' : 'text-gray-900 dark:text-white',
            )"
          >
            {{ plan.name }}
          </h3>
          <div class="mt-2 flex items-baseline gap-1">
            <span
              :class="cn(
                'text-4xl font-extrabold',
                plan.featured ? 'text-white' : 'text-gray-900 dark:text-white',
              )"
            >
              {{ plan.price }}
            </span>
            <span
              :class="cn(
                'text-sm',
                plan.featured ? 'text-white/80' : 'text-gray-500 dark:text-gray-400',
              )"
            >
              /{{ plan.period }}
            </span>
          </div>
          <p
            :class="cn(
              'mt-2 text-sm',
              plan.featured ? 'text-white/80' : 'text-gray-600 dark:text-gray-300',
            )"
          >
            {{ plan.description }}
          </p>
        </div>

        <!-- CTA -->
        <UiButton
          :variant="plan.featured ? 'outline' : 'primary'"
          size="md"
          :class="cn(
            'w-full',
            plan.featured &&
              'border-white text-white hover:bg-white hover:text-[#15A868] dark:border-white dark:text-white',
          )"
        >
          {{ plan.cta }}
        </UiButton>

        <!-- 功能列表 -->
        <ul class="flex flex-col gap-3" role="list">
          <li v-for="feature in plan.features" :key="feature" class="flex items-start gap-2.5">
            <svg
              :class="cn('mt-0.5 size-4 shrink-0', plan.featured ? 'text-white' : 'text-[#15A868]')"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
            <span
              :class="cn(
                'text-sm',
                plan.featured ? 'text-white/90' : 'text-gray-700 dark:text-gray-300',
              )"
            >
              {{ feature }}
            </span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
