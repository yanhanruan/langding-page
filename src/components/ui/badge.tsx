// src/components/ui/badge.tsx
// 徽章组件：用于标签和提示
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-[#15A868]/10 text-[#15A868] dark:bg-[#15A868]/20 dark:text-[#4ade80]",
        secondary:
          "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200",
        outline:
          "border border-gray-200 text-gray-700 dark:border-gray-700 dark:text-gray-200",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
