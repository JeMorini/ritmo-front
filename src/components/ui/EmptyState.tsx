import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col items-start gap-4 py-8', className)}>
      <div className="flex flex-col gap-2">
        <h2 className="typo-title text-text">{title}</h2>
        {description ? (
          <p className="typo-small text-text-muted">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
