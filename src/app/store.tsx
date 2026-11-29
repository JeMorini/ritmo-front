import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import {
  ApiError,
  api,
  getCachedUser,
  getToken,
  setCachedUser,
  setToken,
} from '@/lib/api'
import type {
  Completion,
  Goal,
  Overlay,
  Toast,
  User,
  WeekStatus,
} from '@/types/goal'

type State = {
  bootstrapping: boolean
  authenticated: boolean
  user: User | null
  goals: Goal[]
  completions: Completion[]
  weekStatus: WeekStatus
  /** Figma · sem conexão — conteúdo em cache + banner */
  offline: boolean
  cachedAt: string | null
  overlay: Overlay
  toasts: Toast[]
  saving: boolean
  deleting: boolean
}

type Action =
  | { type: 'BOOTSTRAP_DONE'; user: User | null }
  | { type: 'SET_AUTH'; user: User }
  | { type: 'LOGOUT' }
  | {
      type: 'SET_WEEK'
      goals: Goal[]
      completions: Completion[]
      offline?: boolean
      cachedAt?: string | null
    }
  | { type: 'SET_WEEK_STATUS'; status: WeekStatus }
  | { type: 'SET_OVERLAY'; overlay: Overlay }
  | { type: 'SET_SAVING'; value: boolean }
  | { type: 'SET_DELETING'; value: boolean }
  | { type: 'ADD_TOAST'; toast: Toast }
  | { type: 'REMOVE_TOAST'; id: string }
  | { type: 'UPSERT_GOAL'; goal: Goal }
  | { type: 'DELETE_GOAL'; id: string }
  | { type: 'ADD_COMPLETION'; completion: Completion; done: number }
  | { type: 'REMOVE_COMPLETION'; completionId: string }

const WEEK_CACHE_KEY = 'ritmo_week_cache'

type WeekCache = {
  goals: Goal[]
  completions: Completion[]
  cachedAt: string
}

function readWeekCache(): WeekCache | null {
  try {
    const raw = localStorage.getItem(WEEK_CACHE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as WeekCache
  } catch {
    return null
  }
}

function writeWeekCache(goals: Goal[], completions: Completion[]) {
  const cachedAt = new Date().toISOString()
  localStorage.setItem(
    WEEK_CACHE_KEY,
    JSON.stringify({ goals, completions, cachedAt } satisfies WeekCache),
  )
  return cachedAt
}

function clearWeekCache() {
  localStorage.removeItem(WEEK_CACHE_KEY)
}

const initialState: State = {
  bootstrapping: true,
  authenticated: false,
  user: null,
  goals: [],
  completions: [],
  weekStatus: 'idle',
  offline: false,
  cachedAt: null,
  overlay: { type: 'none' },
  toasts: [],
  saving: false,
  deleting: false,
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'BOOTSTRAP_DONE':
      return {
        ...state,
        bootstrapping: false,
        authenticated: !!action.user,
        user: action.user,
      }
    case 'SET_AUTH':
      return {
        ...state,
        bootstrapping: false,
        authenticated: true,
        user: action.user,
      }
    case 'LOGOUT':
      clearWeekCache()
      return {
        ...initialState,
        bootstrapping: false,
      }
    case 'SET_WEEK':
      return {
        ...state,
        goals: action.goals,
        completions: action.completions,
        weekStatus: 'ready',
        offline: action.offline ?? false,
        cachedAt: action.cachedAt ?? null,
      }
    case 'SET_WEEK_STATUS':
      return { ...state, weekStatus: action.status }
    case 'SET_OVERLAY':
      return { ...state, overlay: action.overlay }
    case 'SET_SAVING':
      return { ...state, saving: action.value }
    case 'SET_DELETING':
      return { ...state, deleting: action.value }
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.toast] }
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) }
    case 'UPSERT_GOAL': {
      const exists = state.goals.some((g) => g.id === action.goal.id)
      const goals = exists
        ? state.goals.map((g) => (g.id === action.goal.id ? action.goal : g))
        : [...state.goals, action.goal]
      if (!state.offline) writeWeekCache(goals, state.completions)
      return { ...state, goals }
    }
    case 'DELETE_GOAL': {
      const goals = state.goals.filter((g) => g.id !== action.id)
      const completions = state.completions.filter((c) => c.goalId !== action.id)
      if (!state.offline) writeWeekCache(goals, completions)
      return {
        ...state,
        goals,
        completions,
        overlay: { type: 'none' },
      }
    }
    case 'ADD_COMPLETION': {
      const completions = [action.completion, ...state.completions]
      const goals = state.goals.map((g) =>
        g.id === action.completion.goalId ? { ...g, done: action.done } : g,
      )
      if (!state.offline) writeWeekCache(goals, completions)
      return { ...state, completions, goals }
    }
    case 'REMOVE_COMPLETION': {
      const completion = state.completions.find((c) => c.id === action.completionId)
      if (!completion) return state
      const completions = state.completions.filter((c) => c.id !== action.completionId)
      const goals = state.goals.map((g) =>
        g.id === completion.goalId && g.done > 0
          ? { ...g, done: g.done - 1 }
          : g,
      )
      if (!state.offline) writeWeekCache(goals, completions)
      return { ...state, completions, goals }
    }
    default:
      return state
  }
}

type StoreApi = {
  state: State
  login: (email: string, password: string) => Promise<{ ok: true } | { ok: false; error: string }>
  loginWithGoogle: (
    accessToken: string,
  ) => Promise<{ ok: true } | { ok: false; error: string }>
  register: (
    name: string,
    email: string,
    password: string,
  ) => Promise<{ ok: true } | { ok: false; error: string }>
  logout: () => void
  forgotPassword: (email: string) => Promise<{ ok: true; resetToken?: string } | { ok: false; error: string }>
  resetPassword: (
    token: string,
    password: string,
  ) => Promise<{ ok: true } | { ok: false; error: string }>
  refreshWeek: () => Promise<void>
  openOverlay: (overlay: Overlay) => void
  closeOverlay: () => void
  pushToast: (toast: Omit<Toast, 'id'> & { id?: string }) => void
  dismissToast: (id: string) => void
  markDone: (id: string) => Promise<void>
  undoCompletion: (completionId: string) => Promise<void>
  createGoal: (name: string, target: number) => Promise<{ ok: true } | { ok: false; error: string }>
  updateGoal: (
    id: string,
    name: string,
    target: number,
  ) => Promise<{ ok: true } | { ok: false; error: string }>
  deleteGoal: (id: string) => Promise<{ ok: true } | { ok: false; error: string }>
}

const StoreContext = createContext<StoreApi | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const dismissToast = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_TOAST', id })
  }, [])

  const pushToast = useCallback((toast: Omit<Toast, 'id'> & { id?: string }) => {
    const id = toast.id ?? `t-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    dispatch({ type: 'ADD_TOAST', toast: { ...toast, id } })
  }, [])

  const refreshWeek = useCallback(async () => {
    dispatch({ type: 'SET_WEEK_STATUS', status: 'loading' })
    try {
      const data = await api<{ goals: Goal[]; completions: Completion[] }>('/week')
      const cachedAt = writeWeekCache(data.goals, data.completions)
      dispatch({
        type: 'SET_WEEK',
        goals: data.goals,
        completions: data.completions,
        offline: false,
        cachedAt,
      })
    } catch (err) {
      const unauthorized =
        err instanceof ApiError &&
        (err.status === 401 || err.code === 'nao-autorizado')
      // sem-conexao OU 500 (Docker/DB fora): usa cache + banner offline
      const cache = readWeekCache()
      if (
        !unauthorized &&
        cache &&
        (cache.goals.length > 0 || cache.completions.length > 0)
      ) {
        dispatch({
          type: 'SET_WEEK',
          goals: cache.goals,
          completions: cache.completions,
          offline: true,
          cachedAt: cache.cachedAt,
        })
        return
      }
      dispatch({ type: 'SET_WEEK_STATUS', status: 'error' })
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    async function boot() {
      const token = getToken()
      if (!token) {
        if (!cancelled) dispatch({ type: 'BOOTSTRAP_DONE', user: null })
        return
      }
      try {
        const data = await api<{ user: User }>('/auth/me')
        if (cancelled) return
        setCachedUser(data.user)
        dispatch({ type: 'BOOTSTRAP_DONE', user: data.user })
      } catch (err) {
        // 401 = token inválido. 500/sem-conexao (ex.: Docker/DB fora) = mantém sessão
        const unauthorized =
          err instanceof ApiError &&
          (err.status === 401 || err.code === 'nao-autorizado')

        if (!unauthorized) {
          const cached = getCachedUser() ?? {
            id: 'offline',
            name: 'Você',
            email: '',
            initials: '?',
          }
          if (!cancelled) {
            dispatch({ type: 'BOOTSTRAP_DONE', user: cached })
          }
          return
        }

        setToken(null)
        sessionStorage.setItem('ritmo_session_expired', '1')
        if (!cancelled) dispatch({ type: 'BOOTSTRAP_DONE', user: null })
      }
    }
    void boot()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (state.authenticated) void refreshWeek()
  }, [state.authenticated, refreshWeek])

  const apiStore = useMemo<StoreApi>(() => {
    const store: StoreApi = {
      state,
      refreshWeek,
      pushToast,
      dismissToast,
      openOverlay: (overlay) => dispatch({ type: 'SET_OVERLAY', overlay }),
      closeOverlay: () => dispatch({ type: 'SET_OVERLAY', overlay: { type: 'none' } }),
      logout: () => {
        setToken(null)
        dispatch({ type: 'LOGOUT' })
      },
      login: async (email, password) => {
        try {
          const data = await api<{ token: string; user: User }>('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
          })
          setToken(data.token)
          setCachedUser(data.user)
          dispatch({ type: 'SET_AUTH', user: data.user })
          return { ok: true }
        } catch (err) {
          if (err instanceof ApiError) {
            return { ok: false, error: err.code }
          }
          return { ok: false, error: 'erro' }
        }
      },
      loginWithGoogle: async (accessToken) => {
        try {
          const data = await api<{ token: string; user: User }>('/auth/google', {
            method: 'POST',
            body: JSON.stringify({ accessToken }),
          })
          setToken(data.token)
          setCachedUser(data.user)
          dispatch({ type: 'SET_AUTH', user: data.user })
          return { ok: true }
        } catch (err) {
          if (err instanceof ApiError) return { ok: false, error: err.code }
          return { ok: false, error: 'erro' }
        }
      },
      register: async (name, email, password) => {
        try {
          const data = await api<{ token: string; user: User }>('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password }),
          })
          setToken(data.token)
          setCachedUser(data.user)
          dispatch({ type: 'SET_AUTH', user: data.user })
          return { ok: true }
        } catch (err) {
          if (err instanceof ApiError) return { ok: false, error: err.code }
          return { ok: false, error: 'erro' }
        }
      },
      forgotPassword: async (email) => {
        try {
          const data = await api<{ ok: true; resetToken?: string }>(
            '/auth/forgot-password',
            {
              method: 'POST',
              body: JSON.stringify({ email }),
            },
          )
          return { ok: true, resetToken: data.resetToken }
        } catch (err) {
          if (err instanceof ApiError) return { ok: false, error: err.code }
          return { ok: false, error: 'erro' }
        }
      },
      resetPassword: async (token, password) => {
        try {
          const data = await api<{ token: string; user: User }>(
            '/auth/reset-password',
            {
              method: 'POST',
              body: JSON.stringify({ token, password }),
            },
          )
          setToken(data.token)
          setCachedUser(data.user)
          dispatch({ type: 'SET_AUTH', user: data.user })
          return { ok: true }
        } catch (err) {
          if (err instanceof ApiError) return { ok: false, error: err.code }
          return { ok: false, error: 'erro' }
        }
      },
      markDone: async (id) => {
        const goal = state.goals.find((g) => g.id === id)
        if (!goal || goal.done >= goal.target || state.offline) return
        try {
          const data = await api<{
            completion: Completion
            done: number
            target: number
          }>('/completions', {
            method: 'POST',
            body: JSON.stringify({ goalId: id }),
          })
          dispatch({
            type: 'ADD_COMPLETION',
            completion: data.completion,
            done: data.done,
          })
          const closed = data.done >= data.target
          pushToast({
            message: closed
              ? `"${goal.name}" fechada nesta semana`
              : `"${goal.name}" concluída · ${data.done} de ${data.target}`,
            actionLabel: 'Desfazer',
            onAction: () => {
              void api(`/completions/${data.completion.id}`, { method: 'DELETE' })
                .then(() =>
                  dispatch({
                    type: 'REMOVE_COMPLETION',
                    completionId: data.completion.id,
                  }),
                )
                .catch(() =>
                  pushToast({
                    message: 'Não deu pra desfazer. Tente de novo.',
                    tone: 'danger',
                    actionLabel: 'Tentar de novo',
                    onAction: () => {
                      void api(`/completions/${data.completion.id}`, {
                        method: 'DELETE',
                      })
                        .then(() =>
                          dispatch({
                            type: 'REMOVE_COMPLETION',
                            completionId: data.completion.id,
                          }),
                        )
                        .catch(() => undefined)
                    },
                  }),
                )
            },
          })
        } catch (err) {
          if (!(err instanceof ApiError)) {
            pushToast({
              message: `Não deu pra marcar "${goal.name}". Tente de novo.`,
              tone: 'danger',
              actionLabel: 'Tentar de novo',
              onAction: () => {
                void store.markDone(id)
              },
            })
            return
          }

          // Figma · já fechada / conflito em outro aparelho ou aba
          if (
            err.code === 'meta-fechada' ||
            err.code === 'ja-completa' ||
            err.code === 'already-complete'
          ) {
            void refreshWeek()
            pushToast({
              message: `Você já completou "${goal.name}" ${goal.target}x nesta semana.`,
              tone: 'danger',
              actionLabel: 'Entendi',
            })
            return
          }

          if (err.code === 'ja-marcada-hoje') {
            void refreshWeek()
            pushToast({
              message: `Você já marcou "${goal.name}" hoje.`,
              tone: 'danger',
              actionLabel: 'Entendi',
            })
            return
          }

          pushToast({
            message: `Não deu pra marcar "${goal.name}". Tente de novo.`,
            tone: 'danger',
            actionLabel: 'Tentar de novo',
            onAction: () => {
              void store.markDone(id)
            },
          })
        }
      },
      undoCompletion: async (completionId) => {
        try {
          await api(`/completions/${completionId}`, { method: 'DELETE' })
          dispatch({ type: 'REMOVE_COMPLETION', completionId })
        } catch {
          pushToast({
            message: 'Não deu pra desfazer. Tente de novo.',
            tone: 'danger',
            actionLabel: 'Tentar de novo',
            onAction: () => {
              void store.undoCompletion(completionId)
            },
          })
        }
      },
      createGoal: async (name, target) => {
        dispatch({ type: 'SET_SAVING', value: true })
        try {
          const data = await api<{ goal: Goal }>('/goals', {
            method: 'POST',
            body: JSON.stringify({ name, target }),
          })
          dispatch({ type: 'UPSERT_GOAL', goal: data.goal })
          dispatch({ type: 'SET_SAVING', value: false })
          dispatch({ type: 'SET_OVERLAY', overlay: { type: 'none' } })
          pushToast({
            message: `Meta cadastrada: ${target}x por semana`,
            actionLabel: 'Desfazer',
            onAction: () => {
              void api(`/goals/${data.goal.id}`, { method: 'DELETE' })
                .then(() => dispatch({ type: 'DELETE_GOAL', id: data.goal.id }))
                .catch(() =>
                  pushToast({
                    message: 'Não deu pra desfazer. Tente de novo.',
                    tone: 'danger',
                    actionLabel: 'Tentar de novo',
                    onAction: () => {
                      void api(`/goals/${data.goal.id}`, { method: 'DELETE' })
                        .then(() =>
                          dispatch({ type: 'DELETE_GOAL', id: data.goal.id }),
                        )
                        .catch(() => undefined)
                    },
                  }),
                )
            },
          })
          return { ok: true }
        } catch (err) {
          dispatch({ type: 'SET_SAVING', value: false })
          if (err instanceof ApiError) {
            if (err.code === 'sem-conexao') return { ok: false, error: 'nao-salvou' }
            return { ok: false, error: err.code }
          }
          return { ok: false, error: 'nao-salvou' }
        }
      },
      updateGoal: async (id, name, target) => {
        dispatch({ type: 'SET_SAVING', value: true })
        try {
          const data = await api<{ goal: Goal }>(`/goals/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({ name, target }),
          })
          dispatch({ type: 'UPSERT_GOAL', goal: data.goal })
          dispatch({ type: 'SET_SAVING', value: false })
          dispatch({ type: 'SET_OVERLAY', overlay: { type: 'none' } })
          pushToast({ message: 'Meta atualizada' })
          return { ok: true }
        } catch (err) {
          dispatch({ type: 'SET_SAVING', value: false })
          if (err instanceof ApiError) {
            if (err.code === 'sem-conexao') return { ok: false, error: 'nao-salvou' }
            return { ok: false, error: err.code }
          }
          return { ok: false, error: 'nao-salvou' }
        }
      },
      deleteGoal: async (id) => {
        const goal = state.goals.find((g) => g.id === id)
        const label = goal?.name ?? 'meta'
        dispatch({ type: 'SET_DELETING', value: true })
        try {
          await api(`/goals/${id}`, { method: 'DELETE' })
          dispatch({ type: 'DELETE_GOAL', id })
          dispatch({ type: 'SET_DELETING', value: false })
          pushToast({ message: `"${label}" foi excluída` })
          return { ok: true }
        } catch {
          dispatch({ type: 'SET_DELETING', value: false })
          pushToast({
            message: `Não deu pra excluir "${label}". Confira a conexão.`,
            tone: 'danger',
            actionLabel: 'Tentar de novo',
            onAction: () => {
              void store.deleteGoal(id)
            },
          })
          return { ok: false, error: 'erro-excluir' }
        }
      },
    }
    return store
  }, [state, refreshWeek, pushToast, dismissToast])

  return (
    <StoreContext.Provider value={apiStore}>{children}</StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
