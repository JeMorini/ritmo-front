import { CircleCheck } from 'lucide-react'
import { icons } from '@/foundations'

const months = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
]

function nextSundayLabel(from = new Date()) {
  const d = new Date(from)
  const day = d.getDay()
  const add = day === 0 ? 7 : 7 - day
  d.setDate(d.getDate() + add)
  return `domingo, ${d.getDate()} de ${months[d.getMonth()]}`
}

/** Figma · Semana · semana concluída — banner sob o progress */
export function WeekCompleteBanner({ total }: { total: number }) {
  return (
    <div
      role="status"
      className="mt-6 flex w-full max-w-[400px] items-start gap-3 rounded-md bg-success-bg px-4 py-3"
    >
      <CircleCheck
        strokeWidth={icons.strokeWidth}
        className="mt-0.5 size-4 shrink-0 text-primary"
        aria-hidden
      />
      <div className="min-w-0">
        <p className="typo-small-strong text-text">Semana fechada</p>
        <p className="mt-1 typo-small text-text-muted">
          Você completou as {total} vezes que planejou. A próxima semana começa{' '}
          {nextSundayLabel()}.
        </p>
      </div>
    </div>
  )
}
