import { Plus } from 'lucide-react'
import { LogoMark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { icons } from '@/foundations'

/**
 * Figma · 2.1 Semana · carregando
 * Desktop: 2 colunas · Mobile: stack + CTA disabled no rodapé
 */
export function WeekLoading() {
  return (
    <>
      <header className="mb-8 flex items-center justify-between gap-3 border-b border-divider pb-8 lg:border-0 lg:pb-0">
        <div className="flex items-center gap-3">
          <LogoMark className="size-7 shrink-0" />
          <Skeleton className="h-7 w-44 md:w-52" />
        </div>
        <Skeleton className="size-9 shrink-0" />
      </header>

      {/* Desktop skeleton */}
      <div
        className="hidden gap-0 lg:grid lg:grid-cols-[minmax(0,464px)_minmax(0,1fr)]"
        aria-busy
        aria-label="Carregando sua semana"
      >
        <aside className="flex flex-col">
          <div className="flex w-full max-w-[400px] flex-col">
            <div className="flex flex-col gap-4">
              <Skeleton className="h-2 w-full rounded-full" />
              <Skeleton className="h-5 w-[85%]" />
            </div>
            <div className="mt-8 border-b border-divider" />
            <div className="mt-6 flex flex-wrap gap-2">
              <Skeleton className="h-9 w-32" />
              <Skeleton className="h-9 w-44" />
              <Skeleton className="h-9 w-56" />
              <Skeleton className="h-9 w-36" />
              <Skeleton className="h-9 w-48" />
              <Skeleton className="h-9 w-28" />
              <Skeleton className="h-9 w-40" />
              <Skeleton className="h-9 w-36" />
            </div>
          </div>
        </aside>

        <section className="flex flex-col gap-6 border-l border-divider pl-16">
          <Skeleton className="mt-2.5 h-7 w-36" />
          <div className="flex flex-col gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-full max-w-md" />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile skeleton — medidas do export 390 */}
      <div
        className="flex flex-col lg:hidden"
        aria-busy
        aria-label="Carregando sua semana"
      >
        <div className="flex flex-col gap-4">
          <Skeleton className="h-2 w-full rounded-full" />
          <Skeleton className="h-5 w-60" />
        </div>

        <div className="mt-8 border-b border-divider" />

        <div className="mt-6 flex flex-col gap-2">
          <div className="flex gap-2">
            <Skeleton className="h-9 w-24 shrink-0" />
            <Skeleton className="h-9 w-[9.375rem] shrink-0" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-[12.5rem] shrink-0" />
            <Skeleton className="h-9 w-[7.5rem] shrink-0" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-[10.625rem] shrink-0" />
            <Skeleton className="h-9 w-[5.625rem] shrink-0" />
          </div>
        </div>

        <Skeleton className="mt-10 h-7 w-36" />

        <div className="mt-10 flex flex-col gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-5 w-full" />
          ))}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 bg-bg px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        <Button
          variant="primary"
          size="sm"
          className="w-full"
          disabled
          leftIcon={<Plus strokeWidth={icons.strokeWidth} className="size-full" />}
        >
          Cadastrar meta
        </Button>
      </div>
    </>
  )
}
