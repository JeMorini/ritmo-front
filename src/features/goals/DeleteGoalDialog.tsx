import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { useStore } from '@/app/store'

function historyCopy(done: number) {
  if (done <= 0) {
    return 'O histórico desta meta some junto. Não dá pra desfazer.'
  }
  if (done === 1) {
    return 'A 1 vez que você marcou nesta semana também sai do histórico. Não dá pra desfazer.'
  }
  return `As ${done} vezes que você marcou nesta semana também saem do histórico. Não dá pra desfazer.`
}

export function DeleteGoalDialog() {
  const { state, closeOverlay, deleteGoal } = useStore()
  const overlay = state.overlay
  const open = overlay.type === 'confirmar-exclusao'
  const goalId = overlay.type === 'confirmar-exclusao' ? overlay.goalId : null
  const goal = state.goals.find((g) => g.id === goalId)

  return (
    <Dialog
      open={open && !!goal}
      title={goal ? `Excluir '${goal.name}'?` : 'Excluir meta?'}
      onClose={closeOverlay}
      footer={
        goal ? (
          <>
            <Button variant="outlined" size="sm" onClick={closeOverlay}>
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
      {goal ? historyCopy(goal.done) : null}
    </Dialog>
  )
}
