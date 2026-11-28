import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { useStore } from '@/app/store'

export function DeleteGoalDialog() {
  const { state, closeOverlay, deleteGoal } = useStore()
  const overlay = state.overlay
  const open = overlay.type === 'confirmar-exclusao'
  const goalId = overlay.type === 'confirmar-exclusao' ? overlay.goalId : null
  const goal = state.goals.find((g) => g.id === goalId)

  return (
    <Dialog
      open={open && !!goal}
      title={goal ? `Excluir "${goal.name}"?` : 'Excluir meta?'}
      onClose={closeOverlay}
      footer={
        goal ? (
          <>
            <Button variant="tertiary" size="sm" onClick={closeOverlay}>
              Cancelar
            </Button>
            <Button
              variant="danger"
              size="sm"
              loading={state.deleting}
              loadingLabel="Excluindo..."
              onClick={() => void deleteGoal(goal.id)}
            >
              Excluir meta
            </Button>
          </>
        ) : null
      }
    >
      {goal
        ? `As ${goal.done} vezes que você marcou nesta semana também saem do histórico. Não dá pra desfazer.`
        : null}
    </Dialog>
  )
}
