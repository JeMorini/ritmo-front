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
        'disabled:pointer-events-none disabled:opacity-50',
        variant === 'bordered' &&
          'size-10 rounded-md border border-border bg-fill-1 hover:border-border-hover active:border-border-hover disabled:text-text-disabled',
        variant === 'soft' &&
          'size-11 rounded-md bg-fill-1 hover:shadow-[inset_0_0_0_999px_var(--color-tint-hover-soft)] active:shadow-[inset_0_0_0_999px_var(--color-tint-pressed)] disabled:text-text-disabled',
        variant === 'ghost' &&
          'size-10 rounded-md text-text-muted hover:bg-tint-hover-soft hover:text-text active:bg-tint-pressed disabled:text-text-disabled',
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
