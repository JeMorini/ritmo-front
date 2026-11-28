import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/** Figma · skeleton bone — fill-1 (#18181A), cantos full */
export function Skeleton({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden
      className={cn('rounded-full bg-fill-1', className)}
      {...props}
    />
  )
}
