import type { ReactNode } from 'react'
import { Logo } from '@/components/brand/Logo'
import { cn } from '@/lib/cn'

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  className,
}: {
  title: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <main className="min-h-dvh bg-bg">
      <div
        className={cn(
          'mx-auto flex w-full max-w-[var(--width-content)] flex-col',
          'px-[var(--spacing-page-x)] pt-10 md:pt-[var(--spacing-page-top)] pb-10',
          className,
        )}
      >
        <Logo className="mb-8 self-start" />
        <header className="mb-8 flex flex-col gap-2">
          <h1 className="typo-display text-text">{title}</h1>
          {subtitle ? (
            <p className="typo-small text-text-muted">{subtitle}</p>
          ) : null}
        </header>
        {children}
        {footer ? <div className="mt-8">{footer}</div> : null}
      </div>
    </main>
  )
}
