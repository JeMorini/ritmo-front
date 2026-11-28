import { useEffect, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Figma · Dialog — modal central (ex.: confirmar exclusão)
 */
export function Dialog({
  open,
  title,
  onClose,
  children,
  footer,
}: {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      <button
        type="button"
        aria-label="Fechar"
        className="absolute inset-0 bg-overlay transition-ritmo-medium"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal
        aria-labelledby="ritmo-dialog-title"
        className={cn(
          'relative z-10 w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-ritmo-strong',
          'transition-ritmo-medium',
        )}
      >
        <h2 id="ritmo-dialog-title" className="typo-title-sm text-text">
          {title}
        </h2>
        <div className="mt-3 typo-small text-text-muted">{children}</div>
        {footer ? (
          <div className="mt-6 flex items-center justify-end gap-3">{footer}</div>
        ) : null}
      </div>
    </div>
  )
}
