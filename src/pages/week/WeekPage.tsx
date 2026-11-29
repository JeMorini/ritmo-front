import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '@/app/store'
import { AppHeader } from '@/components/layout/AppHeader'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { OfflineBanner } from '@/components/ui/OfflineBanner'
import { Progress } from '@/components/ui/Progress'
import { CreateGoalSheet } from '@/features/goals/CreateGoalSheet'
import { EditGoalSheet } from '@/features/goals/EditGoalSheet'
import { DeleteGoalDialog } from '@/features/goals/DeleteGoalDialog'
import { ActivityFeed } from '@/features/week/ActivityFeed'
import { EmptyWeek } from '@/features/week/EmptyWeek'
import { WeekCompleteBanner } from '@/features/week/WeekCompleteBanner'
import { WeekError } from '@/features/week/WeekError'
import { WeekLoading } from '@/features/week/WeekLoading'
import { icons } from '@/foundations'
import { cn } from '@/lib/cn'
import { formatTime, isToday } from '@/lib/date'

export function WeekPage() {
  const { state, markDone, undoCompletion, refreshWeek, openOverlay } = useStore()
  const { goals, completions, weekStatus, offline, cachedAt } = state

  const markedTodayIds = new Set(
    completions.filter((c) => isToday(c.at)).map((c) => c.goalId),
  )
  const totalDone = goals.reduce((acc, g) => acc + g.done, 0)
  const totalTarget = goals.reduce((acc, g) => acc + g.target, 0)
  const isEmpty = goals.length === 0
  const weekComplete =
    !isEmpty && totalTarget > 0 && totalDone >= totalTarget
  const showContent = weekStatus === 'ready'
  const showMobileCta = showContent && !isEmpty
  const isLoading = weekStatus === 'loading' || weekStatus === 'idle'

  return (
    <main className="min-h-dvh bg-bg">
      <div
        className={cn(
          'mx-auto w-full max-w-[1040px] px-5 pt-6 pb-10 lg:px-0 lg:pt-10',
          showMobileCta && 'pb-28 lg:pb-10',
          isLoading && 'pb-28 lg:pb-10',
        )}
      >
        {isLoading ? (
          <WeekLoading />
        ) : (
          <>
            <AppHeader
              className="mb-8"
              showDate={!isEmpty || weekStatus === 'error'}
              showCadastrar={
                weekStatus === 'error' ? true : !isEmpty
              }
            />

            {offline && cachedAt ? (
              <OfflineBanner
                variant="semana"
                className="mb-6"
                savedAtLabel={formatTime(cachedAt)}
              />
            ) : null}

            {weekStatus === 'error' ? (
              <WeekError onRetry={() => void refreshWeek()} />
            ) : null}

            {showContent && isEmpty ? <EmptyWeek /> : null}

            {showContent && !isEmpty ? (
              <div className="grid gap-10 lg:grid-cols-[minmax(0,464px)_minmax(0,1fr)] lg:gap-0">
                {/* Figma · coluna 464 · conteúdo 400 · gap 64 até o divisor (tracinho não encosta) */}
                <aside className="flex flex-col">
                  <div className="flex w-full flex-col lg:max-w-[400px]">
                    <Progress value={totalDone} max={totalTarget} />

                    {weekComplete ? (
                      <WeekCompleteBanner total={totalTarget} />
                    ) : null}

                    <div className="mt-8 border-b border-divider" />

                    <div className="mt-6 flex flex-col gap-4">
                      <div className="flex flex-wrap gap-2">
                        {goals.map((goal) => (
                          <Chip
                            key={goal.id}
                            label={goal.name}
                            done={goal.done}
                            target={goal.target}
                            markedToday={markedTodayIds.has(goal.id)}
                            onClick={
                              offline
                                ? undefined
                                : () => void markDone(goal.id)
                            }
                          />
                        ))}
                      </div>

                      <Link
                        to="/metas"
                        className="w-fit rounded-sm typo-small text-text-muted underline underline-offset-2 transition-ritmo-quick hover:text-text focus-visible:focus-ring"
                      >
                        Gerenciar metas
                      </Link>
                    </div>
                  </div>
                </aside>

                <section className="flex flex-col lg:border-l lg:border-divider lg:pl-16">
                  {/* Figma · título + empty no mesmo bloco (gap 8), como título/subtítulo */}
                  <header className="flex flex-col gap-2 lg:pt-2.5">
                    <h1 className="typo-title leading-6 text-text">Sua semana</h1>
                    {completions.length === 0 ? (
                      <p className="max-w-[22rem] typo-small leading-5 text-text-muted">
                        Você ainda não completou nenhuma meta nesta semana.
                        Quando fizer uma, toque nela aqui em cima.
                      </p>
                    ) : null}
                  </header>
                  {completions.length > 0 ? (
                    <div className="mt-6">
                      <ActivityFeed
                        completions={completions}
                        onUndo={(id) => void undoCompletion(id)}
                      />
                    </div>
                  ) : null}
                </section>
              </div>
            ) : null}
          </>
        )}
      </div>

      {showMobileCta ? (
        <div className="fixed inset-x-0 bottom-0 z-20 bg-bg px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
          <Button
            variant="primary"
            size="sm"
            className="w-full"
            disabled={offline}
            leftIcon={<Plus strokeWidth={icons.strokeWidth} className="size-full" />}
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
