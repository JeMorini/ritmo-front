import { useLayoutEffect, useRef, useState } from 'react'
import { Check, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'

/**
 * Figma · Chip (Semana)
 * - padrão: serrilhado + bg chip + Plus
 * - feita hoje: borda contínua + bg da tela + Check branco
 * - concluído: fill-1 + Check/fração primary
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
  const offline = !onClick && !complete && !markedToday
  const disabled = complete || markedToday || !onClick
  const dashed = !complete && !markedToday

  const ref = useRef<HTMLButtonElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [hover, setHover] = useState(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !dashed) return
    const update = () =>
      setSize({ w: el.offsetWidth, h: el.offsetHeight })
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [dashed, label, done, target])

  const stroke = hover && !offline ? '#3F3F46' : '#27272A'
  const rx = size.h > 0 ? (size.h - 1) / 2 : 0

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={cn(
        'relative inline-flex h-9 max-w-[200px] items-center gap-1.5 rounded-full px-4',
        'typo-small transition-ritmo-fast focus-visible:focus-ring',
        complete
          ? 'cursor-default border border-transparent bg-fill-1 text-text-muted'
          : markedToday
            ? 'cursor-default border border-border bg-bg text-text-muted'
            : offline
              ? 'cursor-default bg-chip text-text-muted'
              : 'cursor-pointer bg-chip text-text',
        className,
      )}
    >
      {dashed && size.w > 0 ? (
        <svg
          aria-hidden
          width={size.w}
          height={size.h}
          className="pointer-events-none absolute left-0 top-0"
        >
          <rect
            x={0.5}
            y={0.5}
            width={size.w - 1}
            height={size.h - 1}
            rx={rx}
            ry={rx}
            fill="none"
            stroke={stroke}
            strokeWidth={1}
            strokeDasharray="3 2"
          />
        </svg>
      ) : null}

      {showCheck ? (
        <Check
          strokeWidth={icons.strokeWidth}
          className={cn(
            'relative size-4 shrink-0',
            complete ? 'text-primary' : 'text-text',
          )}
        />
      ) : (
        <Plus
          strokeWidth={icons.strokeWidth}
          className={cn(
            'relative size-4 shrink-0',
            offline ? 'text-text-muted' : 'text-text',
          )}
        />
      )}
      <span className="relative min-w-0 truncate">
        <span
          className={
            complete || markedToday || offline ? 'text-text-muted' : 'text-text'
          }
        >
          {label}{' '}
        </span>
        <span className={complete ? 'text-primary' : 'text-text-muted'}>
          {done}/{target}
        </span>
      </span>
    </button>
  )
}
