<script setup lang="ts">
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils'

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-[#15A868] text-white hover:bg-[#128a55] focus-visible:ring-[#15A868]",
        outline: "border-2 border-[#15A868] text-[#15A868] hover:bg-[#15A868]/10 focus-visible:ring-[#15A868] dark:border-[#15A868] dark:text-[#15A868]",
        google: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus-visible:ring-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700",
        ghost: "text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-400 dark:text-gray-200 dark:hover:bg-gray-800",
        nav: "rounded-md text-sm font-medium text-gray-700 hover:text-[#15A868] focus-visible:ring-[#15A868] dark:text-gray-200 dark:hover:text-[#15A868]",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-8 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

type ButtonVariants = VariantProps<typeof buttonVariants>

const props = withDefaults(defineProps<{
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  asChild?: boolean
  class?: any
}>(), {
  variant: 'primary',
  size: 'md',
  asChild: false
})

const computedClass = computed(() => {
  return cn(buttonVariants({ variant: props.variant, size: props.size }), props.class)
})
</script>

<template>
  <component :is="asChild ? 'slot' : 'button'" :class="computedClass">
    <slot />
  </component>
</template>
