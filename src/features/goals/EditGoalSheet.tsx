import { Sheet } from '@/components/ui/Sheet'
import { useStore } from '@/app/store'
import { GoalForm } from './GoalForm'

export function EditGoalSheet() {
  const { state, closeOverlay, updateGoal } = useStore()
  const overlay = state.overlay
  const open = overlay.type === 'editar'
  const goalId = overlay.type === 'editar' ? overlay.goalId : null
  const goal = state.goals.find((g) => g.id === goalId)

  return (
    <Sheet open={open && !!goal} title="Editar meta" onClose={closeOverlay}>
      {goal ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <p className="mb-6 shrink-0 typo-small text-text-muted">
            Mude o nome ou quantas vezes por semana. O que você já marcou
            continua contando.
          </p>
          <GoalForm
            key={goal.id}
            initialName={goal.name}
            initialTarget={goal.target}
            alreadyDone={goal.done}
            submitLabel="Salvar alterações"
            loading={state.saving}
            onCancel={closeOverlay}
            onSubmit={(name, target) => updateGoal(goal.id, name, target)}
          />
        </div>
      ) : null}
    </Sheet>
  )
}
