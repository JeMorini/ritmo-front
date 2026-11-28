import { Check, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'

/**
 * Figma · Chip (Semana)
 * - não marcado hoje: dashed + Plus · tudo muted · bg transparente
 * - marcado hoje: solid + Check muted · tudo muted
 * - completo: fill-1 · ícone/fração primary · label muted
 * - offline/disabled: dashed muted · sem hover · max 200px
 */
export function Chip({
  label,
  done,
  target,
  markedToday = false,
  onClick,
  className,
}: {
  label: string
  done: number
  target: number
  markedToday?: boolean
  onClick?: () => void
  className?: string
}) {
  const complete = done >= target && target > 0
  const showCheck = complete || markedToday
  const disabled = complete || !onClick

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex h-9 max-w-[200px] items-center gap-1.5 rounded-full border px-4',
        'typo-small text-text-muted transition-ritmo-fast focus-visible:focus-ring',
        complete
          ? 'cursor-default border-transparent bg-fill-1'
          : !onClick
            ? 'cursor-default border-dashed border-border bg-transparent opacity-70'
            : showCheck
              ? 'border-border bg-transparent hover:border-border-hover'
              : 'border-dashed border-border bg-transparent hover:border-border-hover',
        className,
      )}
    >
      {showCheck ? (
        <Check
          strokeWidth={icons.strokeWidth}
          className={cn(
            'size-3 shrink-0',
            complete ? 'text-primary' : 'text-text-muted',
          )}
        />
      ) : (
        <Plus
          strokeWidth={icons.strokeWidth}
          className="size-3 shrink-0 text-text-muted"
        />
      )}
      <span className="min-w-0 truncate">
        <span className="text-text-muted">{label} </span>
        <span className={complete ? 'text-primary' : 'text-text-muted'}>
          {done}/{target}
        </span>
      </span>
    </button>
  )
}
