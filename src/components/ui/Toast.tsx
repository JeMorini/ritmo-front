import { useEffect } from 'react'
import { AlertCircle, CircleCheck } from 'lucide-react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'
import type { Toast as ToastType } from '@/types/goal'

/** Figma · Toast — ícone + mensagem + ação opcional (Desfazer / Tentar de novo / Entendi) */
export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastType[]
  onDismiss: (id: string) => void
}) {
  return (
    {/* Mobile: acima do CTA fixo “Cadastrar meta”; desktop: bottom padrão */}
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex flex-col items-center gap-2 px-5 lg:bottom-6">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  )
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastType
  onDismiss: (id: string) => void
}) {
  useEffect(() => {
    // Figma · Toast 6s
    const id = window.setTimeout(() => onDismiss(toast.id), 6000)
    return () => window.clearTimeout(id)
  }, [toast.id, onDismiss])

  const isDanger = toast.tone === 'danger'

  return (
    <div
      role="status"
      className={cn(
        // Figma · Toast success e erro usam o mesmo fundo fill-2
        'pointer-events-auto flex w-full max-w-[var(--width-content)] items-center gap-3 rounded-md bg-fill-2 px-4 py-3 shadow-ritmo',
        'typo-small text-text',
      )}
    >
      {isDanger ? (
        <AlertCircle
          strokeWidth={icons.strokeWidth}
          className="size-5 shrink-0 text-danger"
          aria-hidden
        />
      ) : (
        <CircleCheck
          strokeWidth={icons.strokeWidth}
          className="size-5 shrink-0 text-primary"
          aria-hidden
        />
      )}
      <p className="min-w-0 flex-1 text-text">{toast.message}</p>
      {toast.actionLabel ? (
        <button
          type="button"
          className="shrink-0 rounded-sm typo-small-strong text-primary transition-ritmo-quick hover:text-primary-hover focus-visible:focus-ring"
          onClick={() => {
            toast.onAction?.()
            onDismiss(toast.id)
          }}
        >
          {toast.actionLabel}
        </button>
      ) : null}
    </div>
  )
}
