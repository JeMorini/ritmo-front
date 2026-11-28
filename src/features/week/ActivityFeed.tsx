import { HistoryItem } from '@/components/ui/HistoryItem'
import { groupByDayLabel } from '@/lib/date'
import type { Completion } from '@/types/goal'

function splitDayLabel(label: string) {
  const match = label.match(/^(.+?)\s+\((.+)\)$/)
  if (!match) return { title: label, date: null as string | null }
  return { title: match[1], date: match[2] }
}

export function ActivityFeed({
  completions,
  onUndo,
}: {
  completions: Completion[]
  onUndo?: (id: string) => void
}) {
  const groups = groupByDayLabel(completions)

  if (groups.length === 0) {
    return (
      <p className="max-w-md typo-small text-text-muted">
        Você ainda não completou nenhuma meta nesta semana. Quando fizer uma,
        toque nela aqui em cima.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      {groups.map(([label, items]) => {
        const { title, date } = splitDayLabel(label)
        return (
          <section key={label} className="flex flex-col gap-4">
            <h3 className="typo-body-strong text-text">
              {title}
              {date ? (
                <span className="typo-small font-normal text-text-muted">
                  {' '}
                  ({date})
                </span>
              ) : null}
            </h3>
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.id}>
                  <HistoryItem
                    goalName={item.goalName}
                    at={item.at}
                    onUndo={onUndo ? () => onUndo(item.id) : undefined}
                  />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
