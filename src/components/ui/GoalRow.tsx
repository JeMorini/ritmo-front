import { Pencil, Trash2 } from 'lucide-react'
import { icons } from '@/foundations'
import { IconButton } from './IconButton'

/**
 * Figma · GoalRow
 * altura ~76px · nome body-strong · status caption muted
 * botões soft 44px fill-1 · offline: desabilitados
 */
export function GoalRow({
  name,
  done,
  target,
  onEdit,
  onDelete,
  disabled = false,
}: {
  name: string
  done: number
  target: number
  onEdit: () => void
  onDelete: () => void
  disabled?: boolean
}) {
  const closed = done >= target && target > 0

  return (
    <div className="flex min-h-[76px] items-center gap-3 py-4">
      <div className="min-w-0 flex-1">
        <p className="truncate typo-body-strong text-text">{name}</p>
        <p className="typo-caption text-text-muted">
          {closed
            ? `${done} de ${target} · semana fechada`
            : `${done} de ${target} vezes nesta semana`}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <IconButton
          variant="soft"
          label="Editar meta"
          disabled={disabled}
          onClick={onEdit}
        >
          <Pencil strokeWidth={icons.strokeWidth} className="size-full" />
        </IconButton>
        <IconButton
          variant="soft"
          label="Excluir meta"
          disabled={disabled}
          onClick={onDelete}
        >
          <Trash2 strokeWidth={icons.strokeWidth} className="size-full" />
        </IconButton>
      </div>
    </div>
  )
}
