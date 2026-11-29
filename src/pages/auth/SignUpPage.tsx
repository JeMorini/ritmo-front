import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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

export function SignUpPage() {
  const navigate = useNavigate()
  const { register } = useStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<'email-em-uso' | 'offline' | 'erro' | null>(
    null,
  )
  const [emailError, setEmailError] = useState(false)
  const shortPassword = password.length > 0 && password.length < 8

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setEmailError(true)
      return
    }
    if (password.length < 8) return
    setLoading(true)
    setError(null)
    const result = await register(name, email, password)
    setLoading(false)
    if (!result.ok) {
      if (result.error === 'email-em-uso') {
        setError('email-em-uso')
        return
      }
      if (result.error === 'sem-conexao') {
        setError('offline')
        return
      }
      setError('erro')
      return
    }
    navigate('/semana')
  }

  return (
    <AuthLayout
      title="Criar conta"
      subtitle="Leva menos de um minuto. Depois é só cadastrar a primeira meta."
      footer={
        <p className="text-center typo-small text-text-muted">
          Já tem conta?{' '}
          <TextLink to="/entrar" tone="primary" className="typo-small">
            Entrar
          </TextLink>
        </p>
      }
    >
      <div className="flex flex-col gap-6">
        <GoogleButton />

        {error === 'offline' ? (
          <Banner>Sem conexão. Confira a internet e tente de novo.</Banner>
        ) : null}

        {error === 'erro' ? (
          <Banner>Não deu pra criar a conta. Tente de novo.</Banner>
        ) : null}

        <Divider label="ou com e-mail" />

        <form className="flex flex-col gap-5" onSubmit={onSubmit}>
          <Input
            label="Nome"
            name="name"
            autoComplete="name"
            placeholder="Como podemos te chamar?"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            required
          />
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
              if (error === 'email-em-uso') setError(null)
            }}
            onBlur={() => {
              if (email.length > 0 && !isValidEmail(email)) setEmailError(true)
            }}
            error={emailError || error === 'email-em-uso'}
            hint={emailError ? EMAIL_HINT : undefined}
            disabled={loading}
            required
          />
          {error === 'email-em-uso' ? (
            <p className="-mt-3 typo-caption text-danger">
              Já existe uma conta com esse e-mail.{' '}
              <Link
                to="/entrar"
                className="underline underline-offset-2 transition-ritmo-quick hover:text-primary-text"
              >
                Quer entrar?
              </Link>
            </p>
          ) : null}
          <PasswordField
            label="Senha"
            name="password"
            autoComplete="new-password"
            placeholder="Crie uma senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={shortPassword}
            hint={
              shortPassword
                ? 'A senha precisa ter pelo menos 8 caracteres.'
                : 'Mínimo de 8 caracteres.'
            }
            minLength={8}
            disabled={loading}
            required
          />
          <Button type="submit" loading={loading} loadingLabel="Criando conta...">
            Criar conta
          </Button>
        </form>
      </div>
    </AuthLayout>
  )
}
