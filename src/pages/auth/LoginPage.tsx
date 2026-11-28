import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/app/store'
import { GoogleButton } from '@/components/auth/GoogleButton'
import { Banner } from '@/components/ui/Banner'
import { AuthLayout } from '@/components/ui/AuthLayout'
import { Button } from '@/components/ui/Button'
import { Divider } from '@/components/ui/Divider'
import { Input } from '@/components/ui/Input'
import { PasswordField } from '@/components/ui/PasswordField'
import { TextLink } from '@/components/ui/TextLink'

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(false)
    const result = await login(email, password)
    setLoading(false)
    if (!result.ok) {
      setError(true)
      return
    }
    navigate('/semana')
  }

  return (
    <AuthLayout
      title="Entrar"
      subtitle="Que bom te ver de novo. Continue de onde parou na sua semana."
      footer={
        <p className="text-center typo-small text-text-muted">
          Ainda não tem conta?{' '}
          <TextLink to="/criar-conta" tone="primary" className="typo-small">
            Criar conta
          </TextLink>
        </p>
      }
    >
      <div className="flex flex-col gap-6">
        <GoogleButton />

        {error ? (
          <Banner>E-mail ou senha incorretos. Confira e tente de novo.</Banner>
        ) : null}

        <Divider label="ou com e-mail" />

        <form className="flex flex-col gap-5" onSubmit={onSubmit}>
          <Input
            label="E-mail"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="voce@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="flex flex-col gap-2">
            <PasswordField
              label="Senha"
              name="password"
              autoComplete="current-password"
              placeholder="Sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={error}
              required
            />
            <div className="flex justify-end">
              <TextLink to="/esqueci-senha" tone="muted">
                Esqueci minha senha
              </TextLink>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            loading={loading}
            loadingLabel="Entrando..."
          >
            Entrar
          </Button>
        </form>
      </div>
    </AuthLayout>
  )
}
