import { cn } from '@/lib/cn'

export type DividerProps = {
  label?: string
  className?: string
}

export function Divider({ label, className }: DividerProps) {
  if (!label) {
    return <div className={cn('h-px w-full bg-divider', className)} role="separator" />
  }

  return (
    <div
      className={cn('flex w-full items-center gap-3', className)}
      role="separator"
      aria-label={label}
    >
      <div className="h-px flex-1 bg-divider" />
      <span className="typo-caption text-text-muted whitespace-nowrap">{label}</span>
      <div className="h-px flex-1 bg-divider" />
    </div>
  )
}
