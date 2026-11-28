import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@/components/ui/Skeleton'
import { icons } from '@/foundations'

/** Figma · 2.3 Suas metas · carregando */
export function GoalsLoading() {
  return (
    <div
      className="grid gap-10 lg:grid-cols-[minmax(0,464px)_minmax(0,1fr)] lg:gap-0"
      aria-busy
      aria-label="Carregando suas metas"
    >
      <aside className="flex flex-col">
        <Link
          to="/semana"
          className="inline-flex w-fit items-center gap-2 rounded-sm typo-caption text-text-muted focus-visible:focus-ring"
        >
          <ArrowLeft
            strokeWidth={icons.strokeWidth}
            className="size-4 shrink-0"
            aria-hidden
          />
          Voltar pra semana
        </Link>
        <h1 className="mt-6 typo-display text-text">Suas metas</h1>
        <p className="mt-4 typo-small text-text-muted">Carregando suas metas...</p>
        <p className="mt-4 typo-small text-text-muted">
          O lápis muda o nome ou quantas vezes por semana. A lixeira apaga a
          meta e o que você marcou nela nesta semana.
        </p>
      </aside>

      <section className="lg:border-l lg:border-divider lg:pl-[68px]">
        <ul className="divide-y divide-hairline border-b border-hairline">
          {Array.from({ length: 7 }).map((_, i) => (
            <li key={i} className="flex min-h-[76px] items-center gap-3 py-4">
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-52" />
              </div>
              <Skeleton className="size-11 shrink-0 rounded-md" />
              <Skeleton className="size-11 shrink-0 rounded-md" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
