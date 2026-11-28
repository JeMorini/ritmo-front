import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { ToastStack } from '@/components/ui/Toast'
import { useStore } from '@/app/store'
import { GoalsLoading } from '@/features/goals/GoalsLoading'
import { WeekLoading } from '@/features/week/WeekLoading'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { NewPasswordPage } from '@/pages/auth/NewPasswordPage'
import { SignUpPage } from '@/pages/auth/SignUpPage'
import { GoalsPage } from '@/pages/goals/GoalsPage'
import { WeekPage } from '@/pages/week/WeekPage'
import { AppHeader } from '@/components/layout/AppHeader'
import { cn } from '@/lib/cn'

/** Enquanto valida o token: skeleton do Figma (nunca spinner) */
function BootSkeleton() {
  const { pathname } = useLocation()
  const onMetas = pathname.startsWith('/metas')

  return (
    <main className="min-h-dvh bg-bg">
      <div
        className={cn(
          'mx-auto w-full max-w-[1040px] px-5 pt-6 pb-28 lg:px-0 lg:pt-10 lg:pb-10',
        )}
      >
        {onMetas ? (
          <>
            <div className="mb-8 hidden lg:block">
              <AppHeader />
            </div>
            <GoalsLoading />
          </>
        ) : (
          <WeekLoading />
        )}
      </div>
    </main>
  )
}

function Protected() {
  const { state } = useStore()
  if (state.bootstrapping) return <BootSkeleton />
  if (!state.authenticated) return <Navigate to="/entrar" replace />
  return <Outlet />
}

function GuestOnly() {
  const { state } = useStore()
  // Auth: fundo vazio (Figma não tem spinner de bootstrap)
  if (state.bootstrapping) {
    return <main className="min-h-dvh bg-bg" aria-busy aria-label="Carregando" />
  }
  if (state.authenticated) return <Navigate to="/semana" replace />
  return <Outlet />
}

function AppShell() {
  const { state, dismissToast } = useStore()
  return (
    <>
      <Outlet />
      <ToastStack toasts={state.toasts} onDismiss={dismissToast} />
    </>
  )
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route element={<GuestOnly />}>
          <Route path="/entrar" element={<LoginPage />} />
          <Route path="/criar-conta" element={<SignUpPage />} />
          <Route path="/esqueci-senha" element={<ForgotPasswordPage />} />
          <Route path="/nova-senha" element={<NewPasswordPage />} />
        </Route>

        <Route element={<Protected />}>
          <Route path="/semana" element={<WeekPage />} />
          <Route path="/metas" element={<GoalsPage />} />
        </Route>

        <Route path="/" element={<Navigate to="/entrar" replace />} />
        <Route path="*" element={<Navigate to="/entrar" replace />} />
      </Route>
    </Routes>
  )
}
