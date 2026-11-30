import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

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
