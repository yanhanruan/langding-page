<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { cn } from '@/utils'
import UiButton from './UiButton.vue'

const TYPEWRITER_TEXTS = [
  "Write an intro for my project proposal",
  "Improve the tone of this email",
  "Fix grammar in my report",
  "Make this sentence more concise",
]

const PREVIEW_TEXT =
  "The market is ready for innovation like never before, and one of the key drivers of this change is the rise of artificial intelligence. AI has already transformed the way we live and work, and its potential is only just starting to be realized. From chatbots and virtual assistants to self-driving cars and personalized marketing, the possibilities are endless. As businesses start to embrace AI"

const typedText = ref('')
let textIndex = 0
let isDeleting = false
let timeoutId: any

// 打字机效果核心逻辑：
// - isDeleting=false 时逐字“输入”
// - isDeleting=true 时逐字“删除”
// - 删除到空字符串后，切换到下一条文案并继续循环
// 这个函数是通过 setTimeout 递归调用自己的，不是 while 循环。

const typeWriter = () => {
  const currentText = TYPEWRITER_TEXTS[textIndex]
  const speed = 60
  const pause = 2000

  if (!isDeleting) {
    if (typedText.value.length < currentText.length) {
      typedText.value = currentText.slice(0, typedText.value.length + 1)
      timeoutId = setTimeout(typeWriter, speed)
    } else {
      isDeleting = true
      timeoutId = setTimeout(typeWriter, pause)
    }
  } else {
    if (typedText.value.length > 0) {
      typedText.value = currentText.slice(0, typedText.value.length - 1)
      timeoutId = setTimeout(typeWriter, speed / 2)
    } else {
      isDeleting = false
      textIndex = (textIndex + 1) % TYPEWRITER_TEXTS.length
      timeoutId = setTimeout(typeWriter, speed)
    }
  }
}

onMounted(() => {
  // 组件挂载后启动动画
  typeWriter()
})

onUnmounted(() => {
  // 组件卸载时务必清理定时器，避免内存泄漏
  clearTimeout(timeoutId)
})

const brands = ["Cisco", "Databricks", "Expedia", "Zoom", "Dell"]
</script>

<template>
  <section
    class="relative flex min-h-screen items-center overflow-hidden pt-20"
    aria-labelledby="hero-heading"
  >
    <!-- 背景装饰 -->
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="absolute top-1/4 right-0 h-[600px] w-[600px] translate-x-1/2 rounded-full bg-[#15A868]/5 blur-3xl dark:bg-[#15A868]/10" />
      <div class="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-blue-500/5 blur-3xl dark:bg-blue-500/10" />
    </div>

    <div class="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-20 lg:flex-row lg:justify-between lg:py-32">
      <!-- 左侧文案 -->
      <div class="flex max-w-xl flex-col gap-8">
        <h1
          id="hero-heading"
          :class="cn(
            'text-5xl font-extrabold leading-[1.1] tracking-tight text-gray-900',
            'sm:text-6xl lg:text-7xl dark:text-white',
          )"
        >
          You think big. <br />
          We'll take care <br />
          of the details.
        </h1>

        <p class="text-lg leading-relaxed text-gray-600 sm:text-xl dark:text-gray-300">
          Work with an AI partner that helps turn your thoughts into writing
          that's clear, credible, and impossible to ignore.
        </p>

        <!-- CTA 按钮组 -->
        <div class="flex flex-wrap gap-3">
          <UiButton variant="primary" size="lg">
            Sign up
            <span class="text-sm font-normal opacity-80">It's free →</span>
          </UiButton>
          <UiButton variant="google" size="lg" class="gap-3">
            <svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Sign up with Google
          </UiButton>
        </div>

        <!-- 免责声明 -->
        <p class="text-xs text-gray-500 dark:text-gray-400">
          By signing up, you agree to the
          <a href="#" class="text-[#15A868] underline-offset-2 hover:underline">Terms and Conditions</a>
          and
          <a href="#" class="text-[#15A868] underline-offset-2 hover:underline">Privacy Policy</a>.
          California residents, see our
          <a href="#" class="text-[#15A868] underline-offset-2 hover:underline">CA Notice at Collection</a>.
        </p>
      </div>

      <!-- 右侧预览卡片 -->
      <div class="flex w-full justify-center lg:w-auto lg:justify-end">
        <div
          :class="cn(
            'relative w-full max-w-md overflow-hidden rounded-2xl',
            'border border-gray-200/80 bg-white shadow-2xl',
            'dark:border-gray-700/80 dark:bg-gray-900',
          )"
          aria-label="文档编辑器预览"
        >
          <div class="flex items-center gap-2 border-b border-gray-100 px-4 py-3 dark:border-gray-800">
            <div class="flex size-7 items-center justify-center rounded bg-[#2B579A]">
              <span class="text-xs font-bold text-white">W</span>
            </div>
            <div class="flex gap-1">
              <span v-for="item in ['File', 'Home', 'Insert']" :key="item" class="rounded px-2 py-0.5 text-xs text-gray-500 dark:text-gray-400">
                {{ item }}
              </span>
            </div>
          </div>
          <div class="p-5">
            <p class="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {{ PREVIEW_TEXT }}<span class="animate-pulse text-[#15A868]">|</span>
            </p>
            <div
              :class="cn(
                'flex items-center gap-3 rounded-xl border-2 border-[#15A868] px-4 py-3',
                'bg-white shadow-md dark:bg-gray-800',
              )"
            >
              <span class="flex-1 text-sm text-[#15A868]">
                {{ typedText }}<span class="animate-pulse">|</span>
              </span>
              <button class="rounded-full p-1.5 text-[#15A868] transition-colors hover:bg-[#15A868]/10" aria-label="发送">
                <svg class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
            <div class="mt-3 flex justify-end">
              <div class="flex size-8 items-center justify-center rounded-full bg-[#15A868]">
                <span class="text-xs font-bold text-white">G</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部信任背书 -->
    <div
      :class="cn(
        'absolute right-0 bottom-8 left-0',
        'flex flex-col items-center gap-6',
      )"
    >
      <p class="text-sm text-gray-500 dark:text-gray-400">
        Trusted by 50,000 organizations and 40 million people
      </p>
      <div class="flex flex-wrap justify-center gap-8 opacity-40 grayscale">
        <span v-for="brand in brands" :key="brand" class="text-sm font-semibold tracking-wider text-gray-800 dark:text-gray-200">
          {{ brand }}
        </span>
      </div>
    </div>
  </section>
</template>
