import { AlertCircle, Mail } from 'lucide-react'
import { icons } from '@/foundations'
import { cn } from '@/lib/cn'

export function AuthStatusIcon({
  tone,
}: {
  tone: 'primary' | 'danger'
}) {
  const Icon = tone === 'primary' ? Mail : AlertCircle
  return (
    <div
      className={cn(
        'flex size-12 items-center justify-center rounded-full border',
        tone === 'primary'
          ? 'border-primary text-primary'
          : 'border-danger bg-danger-bg text-danger',
      )}
      aria-hidden
    >
      <Icon strokeWidth={icons.strokeWidth} className="size-5" />
    </div>
  )
}
