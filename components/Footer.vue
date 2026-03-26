<script setup lang="ts">
import { cn } from '@/utils'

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
]

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
    <div class="mx-auto max-w-7xl px-6 py-16">
      <div class="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
        <!-- Brand 列 -->
        <div class="col-span-2 sm:col-span-4 lg:col-span-1">
          <div class="flex items-center gap-2">
            <div class="flex size-8 items-center justify-center rounded-full bg-[#15A868]">
              <span class="text-sm font-bold text-white">G</span>
            </div>
            <span class="text-lg font-bold text-gray-900 dark:text-white">
              grammarly
            </span>
          </div>
          <p class="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Improve your writing with AI assistance. Available everywhere you write.
          </p>
        </div>

        <!-- 链接组 -->
        <div v-for="group in footerLinks" :key="group.group">
          <h3 class="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
            {{ group.group }}
          </h3>
          <ul class="flex flex-col gap-3" role="list">
            <li v-for="link in group.links" :key="link">
              <a
                href="#"
                :class="cn(
                  'text-sm text-gray-500 transition-colors hover:text-[#15A868]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15A868]',
                  'dark:text-gray-400 dark:hover:text-[#4ade80]',
                )"
              >
                {{ link }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- 底部版权 -->
      <div class="mt-12 border-t border-gray-200 pt-8 dark:border-gray-800">
        <p class="text-center text-sm text-gray-500 dark:text-gray-400">
          © {{ currentYear }} Grammarly Inc. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>
