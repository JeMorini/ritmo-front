import type { ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'

/** Figma · Banner — fundo danger-bg, ícone danger, texto branco */
export function Banner({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-3 rounded-md border border-danger/40 bg-danger-bg px-4 py-3',
        className,
      )}
    >
      <AlertCircle
        strokeWidth={icons.strokeWidth}
        className="mt-0.5 size-4 shrink-0 text-danger"
      />
      <div className="min-w-0 typo-small text-text">{children}</div>
    </div>
  )
}

/** Alias legado */
export { Banner as Alert }
