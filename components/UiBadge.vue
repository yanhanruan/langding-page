<script setup lang="ts">
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils'

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#15A868]/10 text-[#15A868] dark:bg-[#15A868]/20 dark:text-[#4ade80]",
        secondary: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200",
        outline: "border border-gray-200 text-gray-700 dark:border-gray-700 dark:text-gray-200",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

type BadgeVariants = VariantProps<typeof badgeVariants>

const props = withDefaults(defineProps<{
  variant?: BadgeVariants['variant']
  class?: any
}>(), {
  variant: 'default'
})

const computedClass = computed(() => {
  return cn(badgeVariants({ variant: props.variant }), props.class)
})
</script>

<template>
  <div :class="computedClass">
    <slot />
  </div>
</template>
