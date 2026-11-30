import type { ReactNode } from 'react'
import { Logo } from '@/components/brand/Logo'
import { cn } from '@/lib/cn'

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  className,
  showLogo = true,
  top,
  icon,
  align = 'start',
  vCenter = false,
}: {
  title: string
  subtitle?: ReactNode
  children: ReactNode
  footer?: ReactNode
  className?: string
  showLogo?: boolean
  top?: ReactNode
  icon?: ReactNode
  align?: 'start' | 'center'
  vCenter?: boolean
}) {
  const centered = align === 'center'

  return (
    <main
      className={cn(
        'min-h-dvh bg-bg',
        vCenter && 'flex flex-col justify-center',
      )}
    >
      <div
        className={cn(
          'mx-auto flex w-full max-w-[var(--width-content)] flex-col',
          'px-[var(--spacing-page-x)] pb-10',
          vCenter
            ? 'py-10'
            : 'pt-10 md:pt-[var(--spacing-page-top)]',
          centered && 'items-center text-center',
          className,
        )}
      >
        {top ? <div className={cn('mb-8', centered && 'w-full')}>{top}</div> : null}
        {showLogo ? <Logo className="mb-8 self-start" /> : null}
        {icon ? (
          <div
            className={cn(
              'mb-6 flex',
              centered ? 'justify-center' : 'justify-start',
            )}
          >
            {icon}
          </div>
        ) : null}
        <header
          className={cn(
            'mb-8 flex flex-col gap-2',
            centered && 'items-center',
          )}
        >
          <h1 className="typo-display text-text">{title}</h1>
          {subtitle ? (
            <p className="typo-small text-text-muted">{subtitle}</p>
          ) : null}
        </header>
        <div className={cn('w-full', centered && 'flex flex-col items-stretch')}>
          {children}
        </div>
        {footer ? <div className="mt-8 w-full">{footer}</div> : null}
      </div>
    </main>
  )
}
