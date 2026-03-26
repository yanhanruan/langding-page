<script setup lang="ts">
import { cn } from '@/utils'
import UiButton from './UiButton.vue'
</script>

<template>
  <section
    :class="cn(
      'relative overflow-hidden py-24',
      'bg-gradient-to-br from-[#15A868] to-[#0d8a52]',
    )"
    aria-labelledby="cta-heading"
  >
    <!-- 装饰圆圈 -->
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute top-0 right-0 size-[500px] translate-x-1/3 -translate-y-1/3 rounded-full bg-white/10" />
      <div class="absolute bottom-0 left-0 size-[300px] -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10" />
    </div>

    <div class="relative mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 text-center">
      <h2
        id="cta-heading"
        class="text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
      >
        Start writing with confidence today
      </h2>
      <p class="text-lg text-white/80">
        Join 40 million people who use Grammarly to make their writing clear,
        effective, and mistake-free.
      </p>
      <div class="flex flex-wrap justify-center gap-4">
        <UiButton
          variant="google"
          size="lg"
          class="bg-white text-gray-800 hover:bg-gray-50"
        >
          Get Grammarly — It's free
        </UiButton>
      </div>
    </div>
  </section>
</template>
