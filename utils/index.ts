import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// cn: 用于安全地拼接 className。
// 先用 clsx 处理条件类名/数组/对象，再用 twMerge 解决 Tailwind 冲突（后者覆盖前者）。
// 例如：cn('px-2', isLarge && 'px-4') -> 最终只保留有效的一个 px 类。
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
