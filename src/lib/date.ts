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

const weekdays = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
]

/** Semana domingo → sábado */
function startOfWeek(date: Date) {
  const d = new Date(date)
  d.setDate(d.getDate() - d.getDay())
  d.setHours(0, 0, 0, 0)
  return d
}

export function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function isToday(iso: string, now = new Date()) {
  return sameDay(new Date(iso), now)
}

export function formatWeekRange(date = new Date()) {
  const start = startOfWeek(date)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  const sameMonth = start.getMonth() === end.getMonth()
  if (sameMonth) {
    return `${start.getDate()} a ${end.getDate()} de ${months[start.getMonth()]}`
  }
  return `${start.getDate()} de ${months[start.getMonth()]} a ${end.getDate()} de ${months[end.getMonth()]}`
}

export function formatTime(iso: string) {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function daySectionLabel(iso: string, now = new Date()) {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  const datePart = `${pad(d.getDate())} de ${months[d.getMonth()]}`

  if (sameDay(d, now)) return `Hoje (${datePart})`

  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (sameDay(d, yesterday)) return `Ontem (${datePart})`

  return `${weekdays[d.getDay()]} (${datePart})`
}

export function groupByDayLabel<T extends { at: string }>(items: T[]) {
  const map = new Map<string, T[]>()
  for (const item of items) {
    const label = daySectionLabel(item.at)
    const list = map.get(label) ?? []
    list.push(item)
    map.set(label, list)
  }
  return [...map.entries()]
}
