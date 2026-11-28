import { CircleCheck } from 'lucide-react'
import { formatTime } from '@/lib/date'
import { icons } from '@/foundations'
import { cn } from '@/lib/cn'

/**
 * Figma · HistoryItem
 * desktop: nome corta em 170px · mobile: ocupa espaço livre
 */
export function HistoryItem({
  goalName,
  at,
  onUndo,
  compact = false,
}: {
  goalName: string
  at: string
  onUndo?: () => void
  compact?: boolean
}) {
  return (
    <div className={cn('flex items-start gap-3', compact && 'gap-2')}>
      <CircleCheck
        strokeWidth={icons.strokeWidth}
        className="mt-0.5 size-4 shrink-0 text-primary"
        aria-hidden
      />
      <p
        className={cn(
          'min-w-0 flex-1 text-text-muted',
          compact ? 'typo-caption' : 'typo-small',
        )}
      >
        Você completou{' '}
        <span
          className={cn(
            'inline-block max-w-full truncate align-bottom text-text lg:max-w-[170px]',
            compact ? 'typo-caption font-medium' : 'typo-small-strong',
          )}
          title={goalName}
        >
          {goalName}
        </span>{' '}
        às {formatTime(at)}
      </p>
      {onUndo ? (
        <button
          type="button"
          className="shrink-0 rounded-sm typo-caption text-text-muted underline underline-offset-2 transition-ritmo-quick hover:text-text focus-visible:focus-ring"
          onClick={onUndo}
        >
          Desfazer
        </button>
      ) : null}
    </div>
  )
}
