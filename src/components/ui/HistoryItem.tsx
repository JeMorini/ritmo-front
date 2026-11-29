import { CircleCheck } from 'lucide-react'
import { formatTime } from '@/lib/date'
import { icons } from '@/foundations'
import { cn } from '@/lib/cn'

/**
 * Figma · HistoryItem
 * desktop: "Você completou {nome} às HH:MM" · nome corta em 170px
 * mobile: "{nome} HH:MM Desfazer" (sem "Você completou… às")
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
  const time = formatTime(at)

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
        {/* Desktop */}
        <span className="hidden lg:inline">
          Você completou{' '}
          <span
            className={cn(
              'inline-block max-w-[170px] truncate align-bottom text-text',
              compact ? 'typo-caption font-medium' : 'typo-small-strong',
            )}
            title={goalName}
          >
            {goalName}
          </span>{' '}
          às {time}
        </span>
        {/* Mobile · formato curto */}
        <span className="inline lg:hidden">
          <span
            className={cn(
              'inline-block max-w-full truncate align-bottom text-text',
              compact ? 'typo-caption font-medium' : 'typo-small-strong',
            )}
            title={goalName}
          >
            {goalName}
          </span>{' '}
          {time}
        </span>
      </p>
      {onUndo ? (
        <button
          type="button"
          className="shrink-0 rounded-sm px-1.5 py-0.5 typo-caption text-text-muted underline underline-offset-2 transition-ritmo-quick hover:bg-tint-hover-soft hover:text-text active:bg-tint-pressed focus-visible:focus-ring"
          onClick={onUndo}
        >
          Desfazer
        </button>
      ) : null}
    </div>
  )
}
