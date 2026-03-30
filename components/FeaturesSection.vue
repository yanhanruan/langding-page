<script setup lang="ts">
import { cva } from 'class-variance-authority'
import { cn } from '@/utils'
import UiBadge from './UiBadge.vue'

const featureCardVariants = cva(
  "group relative flex flex-col gap-4 rounded-2xl p-6 transition-all duration-300",
  {
    variants: {
      style: {
        filled:
          "bg-[#15A868]/5 hover:bg-[#15A868]/10 dark:bg-[#15A868]/10 dark:hover:bg-[#15A868]/20",
        outline:
          "border border-gray-200 hover:border-[#15A868]/50 hover:shadow-md dark:border-gray-700 dark:hover:border-[#15A868]/50",
        accent:
          "bg-gray-900 text-white hover:bg-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700",
      },
    },
    defaultVariants: { style: "outline" },
  }
)

const featureList = [
  {
    iconType: 'write',
    title: "Generative AI",
    description: "Generate text, get rewrites, reply to messages, and transform your notes into polished content — all in one place.",
    badge: "New",
    style: "filled",
  },
  {
    iconType: 'grammar',
    title: "Grammar & Spelling",
    description: "Catch mistakes before you send. Grammarly checks for over 400 types of grammatical mistakes.",
    style: "outline",
  },
  {
    iconType: 'tone',
    title: "Tone Detection",
    description: "See how your writing will come across before you send it. Adjust tone in real-time.",
    style: "outline",
  },
  {
    iconType: 'plagiarism',
    title: "Plagiarism Detection",
    description: "Check your work against billions of web pages and academic papers to ensure originality.",
    style: "filled",
  },
  {
    iconType: 'security',
    title: "Enterprise Security",
    description: "SOC 2 Type II certified. Your data is encrypted and never used to train our AI models.",
    style: "outline",
  },
  {
    iconType: 'integrate',
    title: "500+ Integrations",
    description: "Works everywhere you write — Chrome, Google Docs, Microsoft Word, Gmail, and more.",
    style: "outline",
  },
]

// 这里通过 iconType 字段控制每张卡片显示哪一个 SVG 图标。
// 新手如果要新增功能卡片，建议：
// 1) 先在 featureList 里新增一项；
// 2) 再在模板中补充对应 iconType 的 v-else-if 图标分支。
</script>

<template>
  <section
    class="mx-auto max-w-7xl px-6 py-24"
    aria-labelledby="features-heading"
  >
    <!-- 标题区 -->
    <div class="mb-16 flex flex-col items-center gap-4 text-center">
      <UiBadge variant="default">产品特性</UiBadge>
      <h2
        id="features-heading"
        class="max-w-2xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white"
      >
        Everything you need to write with confidence
      </h2>
      <p class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
        From grammar checks to full AI writing assistance, Grammarly has you covered
        across every step of the writing process.
      </p>
    </div>

    <!-- 功能网格 -->
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="feature in featureList"
        :key="feature.title"
        :class="cn(featureCardVariants({ style: feature.style }))"
      >
        <UiBadge v-if="feature.badge" variant="default" class="w-fit">
          {{ feature.badge }}
        </UiBadge>
        <div class="flex size-12 items-center justify-center rounded-xl bg-[#15A868]/10 text-[#15A868] dark:bg-[#15A868]/20">
          <svg v-if="feature.iconType === 'write'" class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <svg v-else-if="feature.iconType === 'grammar'" class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <svg v-else-if="feature.iconType === 'tone'" class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <svg v-else-if="feature.iconType === 'plagiarism'" class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <svg v-else-if="feature.iconType === 'security'" class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <svg v-else-if="feature.iconType === 'integrate'" class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </div>
        <div class="flex flex-col gap-2">
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">{{ feature.title }}</h3>
          <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {{ feature.description }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
