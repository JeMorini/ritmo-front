import { Info } from 'lucide-react'
import { cn } from '@/lib/cn'
import { icons } from '@/foundations'

type OfflineBannerProps = {
  className?: string
} & (
  | {
      /** Figma · 2.1 Semana · sem conexão */
      variant?: 'semana'
      savedAtLabel: string
    }
  | {
      /** Figma · 2.3 Suas metas · sem conexão */
      variant: 'metas'
      savedAtLabel?: never
    }
)

/** Figma · banner sem conexão (fill-1 + ícone info) */
export function OfflineBanner(props: OfflineBannerProps) {
  const { className } = props
  const message =
    props.variant === 'metas'
      ? 'Você está sem conexão. Dá pra editar e excluir metas de novo quando a conexão voltar.'
      : `Você está sem conexão. Mostrando o que foi salvo às ${props.savedAtLabel}. Dá pra marcar metas de novo quando a conexão voltar.`

  return (
    <div
      role="status"
      className={cn(
        'flex items-start gap-3 rounded-md bg-fill-1 px-4 py-3',
        className,
      )}
    >
      <Info
        strokeWidth={icons.strokeWidth}
        className="mt-0.5 size-4 shrink-0 text-text-muted"
        aria-hidden
      />
      <p className="typo-small text-text">{message}</p>
    </div>
  )
}
