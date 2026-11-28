import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { EmptyIllustration } from '@/components/ui/EmptyIllustration'
import { icons } from '@/foundations'
import { useStore } from '@/app/store'

export function EmptyWeek() {
  const { openOverlay } = useStore()

  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center px-5 text-center">
      <EmptyIllustration className="mb-8" />

      <h1 className="typo-display text-text">Sua semana começa aqui</h1>
      <p className="mt-2 max-w-md typo-small text-text-muted">
        Cadastre uma atividade que te faz bem e quantas vezes por semana você quer
        fazer.
      </p>
      <Button
        className="mt-6"
        size="sm"
        leftIcon={<Plus strokeWidth={icons.strokeWidth} className="size-full" />}
        onClick={() => openOverlay({ type: 'cadastrar' })}
      >
        Cadastrar primeira meta
      </Button>
    </div>
  )
}
