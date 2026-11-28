import { ArrowLeft, Plus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '@/app/store'
import { AppHeader } from '@/components/layout/AppHeader'
import { Button } from '@/components/ui/Button'
import { GoalRow } from '@/components/ui/GoalRow'
import { IconButton } from '@/components/ui/IconButton'
import { OfflineBanner } from '@/components/ui/OfflineBanner'
import { CreateGoalSheet } from '@/features/goals/CreateGoalSheet'
import { DeleteGoalDialog } from '@/features/goals/DeleteGoalDialog'
import { EditGoalSheet } from '@/features/goals/EditGoalSheet'
import { GoalsLoading } from '@/features/goals/GoalsLoading'
import { WeekError } from '@/features/week/WeekError'
import { icons } from '@/foundations'
import { cn } from '@/lib/cn'
export function GoalsPage() {
  const navigate = useNavigate()
  const { state, openOverlay, refreshWeek } = useStore()
  const totalTarget = state.goals.reduce((acc, g) => acc + g.target, 0)
  const isLoading = state.weekStatus === 'loading' || state.weekStatus === 'idle'
  const showReady = state.weekStatus === 'ready'
  const summary = `${state.goals.length} ${
    state.goals.length === 1 ? 'meta' : 'metas'
  }, ${totalTarget} vezes por semana no total.`

  return (
    <main className="min-h-dvh bg-bg">
      <div className="mx-auto hidden w-full max-w-[1040px] pt-10 lg:block">
        <AppHeader className="mb-8" />
      </div>

      <div
        className={cn(
          'mx-auto w-full max-w-[1040px] px-5 pt-6 pb-28 lg:px-0 lg:pb-10',
          !(showReady || isLoading) && 'lg:pt-0',
        )}
      >
        {/* Figma · mobile */}
        <div className="mb-6 flex items-start gap-3 lg:hidden">
          <IconButton
            variant="soft"
            label="Voltar pra semana"
            onClick={() => navigate('/semana')}
          >
            <ArrowLeft strokeWidth={icons.strokeWidth} className="size-full" />
          </IconButton>
          <div className="min-w-0 flex-1 pt-1">
            <h1 className="typo-title text-text">Suas metas</h1>
            {showReady ? (
              <p className="mt-1 typo-small text-text-muted">{summary}</p>
            ) : isLoading ? (
              <p className="mt-1 typo-small text-text-muted">
                Carregando suas metas...
              </p>
            ) : null}
          </div>
        </div>

        {state.offline ? (
          <OfflineBanner variant="metas" className="mb-8" />
        ) : null}

        {isLoading ? (
          <>
            <div className="hidden lg:block">
              <GoalsLoading />
            </div>
            <div
              className="pb-4 lg:hidden"
              aria-busy
              aria-label="Carregando suas metas"
            >
              <ul className="divide-y divide-hairline border-b border-hairline">
                {Array.from({ length: 7 }).map((_, i) => (
                  <li key={i} className="flex min-h-[76px] items-center gap-3 py-4">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-5 w-40 rounded-full bg-fill-1" />
                      <div className="h-4 w-52 rounded-full bg-fill-1" />
                    </div>
                    <div className="size-11 shrink-0 rounded-md bg-fill-1" />
                    <div className="size-11 shrink-0 rounded-md bg-fill-1" />
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : null}

        {state.weekStatus === 'error' ? (
          <WeekError onRetry={() => void refreshWeek()} />
        ) : null}

        {showReady ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,464px)_minmax(0,1fr)] lg:gap-0">
            {/* Figma · gaps: voltar→título 24 · título→resumo 16 · resumo→ajuda 16 */}
            <aside className="hidden flex-col lg:flex">
              <Link
                to="/semana"
                className="inline-flex w-fit items-center gap-2 rounded-sm typo-caption text-text-muted transition-ritmo-quick hover:text-text focus-visible:focus-ring"
              >
                <ArrowLeft
                  strokeWidth={icons.strokeWidth}
                  className="size-4 shrink-0"
                  aria-hidden
                />
                Voltar pra semana
              </Link>
              <h1 className="mt-6 typo-display text-text">Suas metas</h1>
              <p className="mt-4 typo-small text-text-muted">{summary}</p>
              <p className="mt-4 typo-small text-text-muted">
                O lápis muda o nome ou quantas vezes por semana. A lixeira apaga
                a meta e o que você marcou nela nesta semana.
              </p>
            </aside>

            {/* Figma · divisor vertical zinc-900 · linhas #101012 · pl 68 */}
            <section className="lg:border-l lg:border-divider lg:pl-[68px]">
              {state.goals.length === 0 ? (
                <p className="py-6 typo-small text-text-muted">
                  Você ainda não tem metas cadastradas.
                </p>
              ) : (
                <ul className="divide-y divide-hairline border-b border-hairline">
                  {state.goals.map((goal) => (
                    <li key={goal.id}>
                      <GoalRow
                        name={goal.name}
                        done={goal.done}
                        target={goal.target}
                        disabled={state.offline}
                        onEdit={() =>
                          openOverlay({ type: 'editar', goalId: goal.id })
                        }
                        onDelete={() =>
                          openOverlay({
                            type: 'confirmar-exclusao',
                            goalId: goal.id,
                          })
                        }
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        ) : null}
      </div>

      {showReady || isLoading ? (
        <div className="fixed inset-x-0 bottom-0 z-20 bg-bg px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
          <Button
            variant="primary"
            size="sm"
            className="w-full"
            disabled={state.offline}
            leftIcon={
              <Plus strokeWidth={icons.strokeWidth} className="size-full" />
            }
            onClick={() => openOverlay({ type: 'cadastrar' })}
          >
            Cadastrar meta
          </Button>
        </div>
      ) : null}

      <CreateGoalSheet />
      <EditGoalSheet />
      <DeleteGoalDialog />
    </main>
  )
}
