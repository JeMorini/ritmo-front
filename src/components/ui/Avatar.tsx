import { cn } from '@/lib/cn'

/** Figma · Avatar */
export function Avatar({
  initials,
  label,
  className,
}: {
  initials: string
  label?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-fill-2 typo-small-strong text-text',
        className,
      )}
      aria-label={label ?? initials}
      title={label}
    >
      {initials}
    </div>
  )
}
