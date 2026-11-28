import { Sheet } from '@/components/ui/Sheet'
import { useStore } from '@/app/store'
import { GoalForm } from './GoalForm'

export function CreateGoalSheet() {
  const { state, closeOverlay, createGoal } = useStore()
  const open = state.overlay.type === 'cadastrar'

  return (
    <Sheet open={open} title="Cadastrar meta" onClose={closeOverlay}>
      <div className="flex min-h-0 flex-1 flex-col">
        <p className="mb-6 shrink-0 typo-small text-text-muted">
          Uma atividade que te faz bem e quantas vezes por semana você quer
          fazer.
        </p>
        <GoalForm
          submitLabel="Salvar"
          loading={state.saving}
          onCancel={closeOverlay}
          onSubmit={createGoal}
        />
      </div>
    </Sheet>
  )
}
