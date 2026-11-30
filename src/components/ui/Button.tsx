import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'
import { borderedField } from './fieldStyles'

/**
 * Figma · Regras de interação
 * primary | secondary (preenchido) | outlined (com borda) | tertiary/ghost (sem borda)
 * Foco só teclado · loading mantém tamanho e cor · spinner = currentColor
 */
type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'outlined'
  | 'danger'
  | 'ghost'

type ButtonSize = 'md' | 'sm' | 'icon'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  selected?: boolean
  loadingLabel?: string
  leftIcon?: ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 typo-small-strong select-none disabled:pointer-events-none'

const variants: Record<ButtonVariant, string> = {
  primary: cn(
    'rounded-md bg-primary text-on-primary transition-ritmo-quick',
    'hover:bg-primary-hover',
    'active:bg-primary-pressed',
    'focus-visible:focus-ring',
  ),
  secondary: cn(
    'rounded-md bg-fill-1 text-text transition-ritmo-quick',
    'hover:shadow-[inset_0_0_0_999px_var(--color-tint-hover-soft)]',
    'active:shadow-[inset_0_0_0_999px_var(--color-tint-pressed)]',
    'focus-visible:focus-ring',
  ),
  tertiary: cn(
    'rounded-md bg-transparent text-text transition-ritmo-quick',
    'hover:bg-tint-hover-soft',
    'active:bg-tint-pressed',
    'focus-visible:focus-ring',
    'data-[selected=true]:bg-tint-selected',
  ),
  outlined: borderedField,
  danger: cn(
    'rounded-md bg-danger text-on-danger transition-ritmo-quick',
    'hover:opacity-90',
    'active:opacity-80',
    'focus-visible:focus-ring',
  ),
  ghost: cn(
    'rounded-md bg-transparent text-text transition-ritmo-quick',
    'hover:bg-tint-hover-soft',
    'active:bg-tint-pressed',
    'focus-visible:focus-ring',
    'data-[selected=true]:bg-tint-selected',
  ),
}

/** Cores de disabled — NÃO aplicar no loading (Figma mantém a cor da variante) */
const disabledColors: Record<ButtonVariant, string> = {
  primary: 'disabled:bg-fill-1 disabled:text-text-disabled',
  secondary: 'disabled:text-text-disabled',
  tertiary: 'disabled:text-text-disabled',
  outlined: '',
  danger: 'disabled:bg-fill-1 disabled:text-text-disabled disabled:opacity-100',
  ghost: 'disabled:text-text-disabled',
}

/** Figma · loading mantém a cor (atributo disabled não pode cinzar o botão) */
const loadingColors: Record<ButtonVariant, string> = {
  primary: 'disabled:bg-primary disabled:text-on-primary',
  secondary: 'disabled:bg-fill-1 disabled:text-text',
  tertiary: 'disabled:bg-transparent disabled:text-text',
  outlined: 'disabled:text-text',
  danger: 'disabled:bg-danger disabled:text-on-danger disabled:opacity-100',
  ghost: 'disabled:bg-transparent disabled:text-text',
}

const sizes: Record<ButtonSize, string> = {
  md: 'h-12 w-full px-4',
  sm: 'h-11 w-auto min-w-0 px-4',
  icon: 'size-10 shrink-0',
}

function LoadingSpinner() {
  return (
    <span
      className="size-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden
    />
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  selected = false,
  loadingLabel,
  leftIcon,
  className,
  children,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      className={cn(
        base,
        variants[variant],
        loading ? loadingColors[variant] : disabledColors[variant],
        sizes[size],
        className,
      )}
      disabled={isDisabled}
      data-selected={selected || undefined}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <>
          <LoadingSpinner />
          <span className="typo-small-strong">{loadingLabel ?? '...'}</span>
        </>
      ) : (
        <>
          {leftIcon ? (
            <span
              className="inline-flex shrink-0"
              style={{ width: icons.sizeButton, height: icons.sizeButton }}
            >
              {leftIcon}
            </span>
          ) : null}
          {children}
        </>
      )}
    </button>
  )
}
