import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '@/app/store'
import { AuthLayout } from '@/components/ui/AuthLayout'
import { Button } from '@/components/ui/Button'
import { PasswordField } from '@/components/ui/PasswordField'
import { TextLink } from '@/components/ui/TextLink'

export function NewPasswordPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const { resetPassword } = useStore()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [expired, setExpired] = useState(!token)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (expired || !token) return
    if (confirm !== password) return
    setLoading(true)
    const result = await resetPassword(token, password)
    setLoading(false)
    if (!result.ok) {
      setExpired(true)
      return
    }
    navigate('/semana')
  }

  if (expired) {
    return (
      <AuthLayout
        title="Link expirado"
        subtitle="Esse link não é mais válido. Peça um novo para criar sua senha."
        footer={
          <p className="text-center typo-small text-text-muted">
            <TextLink to="/esqueci-senha" tone="primary" className="typo-small">
              Pedir novo link
            </TextLink>
          </p>
        }
      >
        <Button type="button" onClick={() => navigate('/esqueci-senha')}>
          Pedir novo link
        </Button>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Nova senha"
      subtitle="Escolha uma senha nova para acessar sua conta."
      footer={
        <p className="text-center typo-small text-text-muted">
          <TextLink to="/entrar" tone="muted" className="typo-small">
            Voltar para entrar
          </TextLink>
        </p>
      }
    >
      <form className="flex flex-col gap-5" onSubmit={onSubmit}>
        <PasswordField
          label="Nova senha"
          name="password"
          autoComplete="new-password"
          placeholder="Sua nova senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />
        <PasswordField
          label="Confirmar senha"
          name="confirm"
          autoComplete="new-password"
          placeholder="Repita a senha"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={confirm.length > 0 && confirm !== password}
          hint={
            confirm.length > 0 && confirm !== password
              ? 'As senhas não batem. Confira e tente de novo.'
              : undefined
          }
          required
        />
        <Button type="submit" loading={loading} loadingLabel="Salvando...">
          Salvar senha
        </Button>
      </form>
    </AuthLayout>
  )
}
