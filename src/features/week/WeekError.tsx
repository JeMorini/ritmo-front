import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { icons } from '@/foundations'

/** Figma · 2.1 Semana · erro ao carregar — centro da página */
export function WeekError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center px-5 text-center">
      <div className="mb-6 flex size-12 items-center justify-center rounded-full bg-danger-bg">
        <AlertCircle
          strokeWidth={icons.strokeWidth}
          className="size-5 text-danger"
          aria-hidden
        />
      </div>
      <h1 className="typo-title text-text">Não deu pra carregar sua semana</h1>
      <p className="mt-2 max-w-sm typo-small text-text-muted">
        Pode ser a conexão ou um problema nosso. Suas metas estão salvas.
      </p>
      <Button
        variant="secondary"
        size="sm"
        className="mt-6"
        onClick={onRetry}
      >
        Tentar de novo
      </Button>
    </div>
  )
}
