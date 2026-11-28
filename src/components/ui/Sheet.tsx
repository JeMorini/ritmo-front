import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'
import { IconButton } from './IconButton'

/** Drawer lateral (Cadastrar / Editar meta) — alinhado ao Figma */
export function Sheet({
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
    <div className="fixed inset-0 z-40 flex justify-end">
      <button
        type="button"
        aria-label="Fechar"
        className="absolute inset-0 bg-overlay transition-ritmo-medium"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal
        aria-label={title}
        className={cn(
          'relative z-10 flex h-full w-full flex-col bg-surface shadow-ritmo-strong',
          'md:w-[var(--width-drawer)]',
          'max-md:mt-auto max-md:h-auto max-md:max-h-[90dvh] max-md:rounded-t-xl',
          'transition-ritmo-medium',
        )}
      >
        <header className="flex shrink-0 items-start justify-between gap-3 px-5 pt-5 pb-2">
          <h2 className="typo-title text-text">{title}</h2>
          <IconButton label="Fechar" onClick={onClose}>
            <X strokeWidth={icons.strokeWidth} className="size-full" />
          </IconButton>
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-5 pb-5 pt-2">
          {children}
        </div>
        {footer ? (
          <footer className="shrink-0 border-t border-divider px-5 py-4">
            {footer}
          </footer>
        ) : null}
      </aside>
    </div>
  )
}
