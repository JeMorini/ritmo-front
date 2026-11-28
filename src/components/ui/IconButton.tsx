import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'

/**
 * Figma · IconButton
 * ghost | bordered (com borda) | soft (só fill-1, 44px — GoalRow Figma)
 */
export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  children: ReactNode
  variant?: 'ghost' | 'bordered' | 'soft'
}

export function IconButton({
  label,
  children,
  className,
  variant = 'ghost',
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'inline-flex items-center justify-center text-text',
        'transition-ritmo-quick focus-visible:focus-ring',
        'disabled:text-text-disabled disabled:pointer-events-none',
        variant === 'bordered' &&
          'size-10 rounded-md border border-border bg-fill-1 hover:border-border-hover hover:bg-fill-2 active:bg-tint-pressed',
        variant === 'soft' &&
          'size-11 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed',
        variant === 'ghost' &&
          'size-10 rounded-md text-text-muted hover:bg-tint-hover-soft hover:text-text active:bg-tint-pressed',
        className,
      )}
      {...props}
    >
      <span
        className="inline-flex"
        style={{ width: icons.sizeButton, height: icons.sizeButton }}
      >
        {children}
      </span>
    </button>
  )
}
