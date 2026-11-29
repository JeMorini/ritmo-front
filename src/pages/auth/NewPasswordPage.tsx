import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '@/app/store'
import { AuthStatusIcon } from '@/components/auth/AuthStatusIcon'
import { AuthLayout } from '@/components/ui/AuthLayout'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { PasswordField } from '@/components/ui/PasswordField'
import { TextLink } from '@/components/ui/TextLink'

export function NewPasswordPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const accountEmail = params.get('email') ?? ''
  const { resetPassword } = useStore()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [offline, setOffline] = useState(false)
  const [expired, setExpired] = useState(!token)
  const mismatch = confirm.length > 0 && confirm !== password

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (expired || !token || mismatch) return
    setLoading(true)
    setOffline(false)
    const result = await resetPassword(token, password)
    setLoading(false)
    if (!result.ok) {
      if (result.error === 'sem-conexao') {
        setOffline(true)
        return
      }
      setExpired(true)
      return
    }
    navigate('/semana')
  }

  if (expired) {
    return (
      <AuthLayout
        showLogo={false}
        vCenter
        align="center"
        icon={<AuthStatusIcon tone="danger" />}
        title="Esse link expirou"
        subtitle="Links de troca de senha valem por 1 hora. Peça um novo e use o mais recente que chegar."
        footer={
          <p className="text-center typo-small text-text-muted">
            Ou{' '}
            <TextLink to="/entrar" tone="primary" className="typo-small">
              voltar para entrar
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
      title="Crie uma nova senha"
      subtitle={
        accountEmail ? (
          <>
            Para a conta <span className="text-text">{accountEmail}</span>.
          </>
        ) : (
          'Crie uma nova senha para acessar sua conta.'
        )
      }
    >
      <form className="flex flex-col gap-5" onSubmit={onSubmit}>
        {offline ? (
          <Banner>Sem conexão. Confira a internet e tente de novo.</Banner>
        ) : null}
        <PasswordField
          label="Nova senha"
          name="password"
          autoComplete="new-password"
          placeholder="Mínimo de 8 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          disabled={loading}
          required
        />
        <PasswordField
          label="Repita a nova senha"
          name="confirm"
          autoComplete="new-password"
          placeholder="Digite de novo"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={mismatch}
          hint={mismatch ? 'As senhas não são iguais.' : undefined}
          disabled={loading}
          required
        />
        <Button
          type="submit"
          loading={loading}
          loadingLabel="Salvando..."
          disabled={mismatch}
        >
          Salvar nova senha
        </Button>
      </form>
    </AuthLayout>
  )
}
