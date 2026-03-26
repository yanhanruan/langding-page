// src/components/ui/button.tsx
// 按钮组件：支持多种变体和尺寸，完整 a11y
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // 基础样式
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // 主色按钮（绿色）
        primary:
          "bg-[#15A868] text-white hover:bg-[#128a55] focus-visible:ring-[#15A868]",
        // 描边按钮
        outline:
          "border-2 border-[#15A868] text-[#15A868] hover:bg-[#15A868]/10 focus-visible:ring-[#15A868] dark:border-[#15A868] dark:text-[#15A868]",
        // Google 登录按钮
        google:
          "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus-visible:ring-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700",
        // 幽灵按钮
        ghost:
          "text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-400 dark:text-gray-200 dark:hover:bg-gray-800",
        // 导航文字按钮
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
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** 使用子元素作为渲染目标（如 Link） */
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
