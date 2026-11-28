import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'

/** Figma · Stepper — "N x na semana", de 1 a 7 */
export function Stepper({
  value,
  onChange,
  min = 1,
  max = 7,
  error = false,
  className,
}: {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  error?: boolean
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Diminuir"
          disabled={value <= min}
          className={cn(
            'inline-flex size-12 items-center justify-center rounded-md border border-border bg-fill-1',
            'text-text transition-ritmo-quick hover:border-border-hover focus-visible:focus-ring',
            'disabled:text-text-disabled',
          )}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus strokeWidth={icons.strokeWidth} className="size-4" />
        </button>
        <div
          data-error={error || undefined}
          className={cn(
            'flex h-12 flex-1 items-center justify-center rounded-md border bg-fill-1 typo-body-strong text-text',
            error ? 'border-danger' : 'border-border',
          )}
        >
          <span className="typo-body-strong">{value}</span>
          <span className="ml-1 typo-small text-text-muted">x na semana</span>
        </div>
        <button
          type="button"
          aria-label="Aumentar"
          disabled={value >= max}
          className={cn(
            'inline-flex size-12 items-center justify-center rounded-md border border-border bg-fill-1',
            'text-text transition-ritmo-quick hover:border-border-hover focus-visible:focus-ring',
            'disabled:text-text-disabled',
          )}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus strokeWidth={icons.strokeWidth} className="size-4" />
        </button>
      </div>
      <p className="typo-caption text-text-muted">
        De {min} a {max} vezes por semana.
      </p>
    </div>
  )
}
