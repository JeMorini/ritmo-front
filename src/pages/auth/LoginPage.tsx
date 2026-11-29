import { useEffect, useState, type FormEvent } from 'react'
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
import { EMAIL_HINT, isValidEmail } from '@/lib/email'

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [offline, setOffline] = useState(false)
  const [googleOnly, setGoogleOnly] = useState(false)
  const [sessionExpired, setSessionExpired] = useState(false)
  const [emailError, setEmailError] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('ritmo_session_expired') === '1') {
      sessionStorage.removeItem('ritmo_session_expired')
      setSessionExpired(true)
    }
  }, [])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setEmailError(true)
      return
    }
    setLoading(true)
    setError(false)
    setOffline(false)
    setGoogleOnly(false)
    const result = await login(email, password)
    setLoading(false)
    if (!result.ok) {
      if (result.error === 'sem-conexao') {
        setOffline(true)
        return
      }
      if (
        result.error === 'conta-google' ||
        result.error === 'google-only'
      ) {
        setGoogleOnly(true)
        return
      }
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

        {sessionExpired ? (
          <Banner>Sua sessão expirou. Entre de novo para continuar.</Banner>
        ) : null}

        {offline ? (
          <Banner>Sem conexão. Confira a internet e tente de novo.</Banner>
        ) : null}

        {googleOnly ? (
          <Banner>
            Essa conta foi criada com o Google. Use &quot;Continuar com
            Google&quot; para entrar.
          </Banner>
        ) : null}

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
            onChange={(e) => {
              setEmail(e.target.value)
              if (emailError) setEmailError(false)
            }}
            onBlur={() => {
              if (email.length > 0 && !isValidEmail(email)) setEmailError(true)
            }}
            error={emailError}
            hint={emailError ? EMAIL_HINT : undefined}
            disabled={loading}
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
              disabled={loading}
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
