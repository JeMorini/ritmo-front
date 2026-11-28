import { Plus } from 'lucide-react'
import { useStore } from '@/app/store'
import { Logo, LogoMark } from '@/components/brand/Logo'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { formatWeekRange } from '@/lib/date'
import { icons } from '@/foundations'
import { cn } from '@/lib/cn'

export function AppHeader({
  showDate = true,
  showCadastrar = true,
  className,
}: {
  showDate?: boolean
  /** Figma · Semana vazia: só logo + avatar (CTA fica no EmptyWeek) */
  showCadastrar?: boolean
  className?: string
}) {
  const { state, openOverlay, logout } = useStore()
  const user = state.user

  return (
    <header className={cn('flex items-center justify-between gap-3', className)}>
      <div className="flex min-w-0 items-center gap-3">
        {showDate ? (
          <>
            <LogoMark className="size-7 shrink-0" />
            <p className="truncate typo-title-sm text-text md:typo-title">
              {formatWeekRange()}
            </p>
          </>
        ) : (
          <Logo />
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {/* Figma · mobile: CTA fica no rodapé; desktop: no header
            (wrapper — Button base usa inline-flex e sobrescreve `hidden`) */}
        {showCadastrar ? (
          <div className="hidden lg:block">
            <Button
              variant="primary"
              size="sm"
              disabled={state.offline}
              leftIcon={<Plus strokeWidth={icons.strokeWidth} className="size-full" />}
              onClick={() => openOverlay({ type: 'cadastrar' })}
            >
              Cadastrar meta
            </Button>
          </div>
        ) : null}
        {user ? (
          <button
            type="button"
            className="rounded-full focus-visible:focus-ring"
            title={`Sair (${user.email})`}
            onClick={logout}
          >
            <Avatar initials={user.initials} label={user.name} />
          </button>
        ) : null}
      </div>
    </header>
  )
}
