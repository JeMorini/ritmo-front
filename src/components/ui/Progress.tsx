import { cn } from '@/lib/cn'

/** Figma · Progress — barra 8px / fill-1 track / gap 16px / texto muted · % text */
export function Progress({
  value,
  max,
  className,
}: {
  value: number
  max: number
  className?: string
}) {
  const percent = max === 0 ? 0 : Math.round((value / max) * 100)

  return (
    <div className={cn('flex w-full flex-col gap-4 lg:max-w-[400px]', className)}>
      <div className="h-2 w-full overflow-hidden rounded-full bg-fill-1">
        <div
          className="h-full rounded-full bg-primary transition-ritmo-fast"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="flex items-start justify-between gap-3">
        <p className="typo-small text-text-muted">
          Você completou {value} de {max} vezes nesta semana.
        </p>
        <p className="shrink-0 typo-small-strong text-text">{percent}%</p>
      </div>
    </div>
  )
}
