export type Goal = {
  id: string
  name: string
  target: number
  done: number
  createdAt: string
}

export type Completion = {
  id: string
  goalId: string
  goalName: string
  at: string
}

export type User = {
  id: string
  name: string
  email: string
  initials: string
}

export type Overlay =
  | { type: 'none' }
  | { type: 'cadastrar' }
  | { type: 'editar'; goalId: string }
  | { type: 'confirmar-exclusao'; goalId: string }

export type Toast = {
  id: string
  message: string
  tone?: 'default' | 'danger'
  actionLabel?: string
  onAction?: () => void
}

export type WeekStatus = 'idle' | 'loading' | 'ready' | 'error'
