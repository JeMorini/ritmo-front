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

export function SignUpPage() {
  const navigate = useNavigate()
  const { register } = useStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const result = await register(name, email, password)
    setLoading(false)
    if (!result.ok) {
      setError(
        result.error === 'email-em-uso'
          ? 'Já existe uma conta com esse e-mail.'
          : 'Não deu pra criar a conta. Tente de novo.',
      )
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

        {error ? <Banner>{error}</Banner> : null}

        <Divider label="ou com e-mail" />

        <form className="flex flex-col gap-5" onSubmit={onSubmit}>
          <Input
            label="Nome"
            name="name"
            autoComplete="name"
            placeholder="Como podemos te chamar?"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
          <PasswordField
            label="Senha"
            name="password"
            autoComplete="new-password"
            placeholder="Crie uma senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            hint="Mínimo de 8 caracteres."
            minLength={8}
            required
          />
          <Button type="submit" loading={loading} loadingLabel="Criando...">
            Criar conta
          </Button>
        </form>
      </div>
    </AuthLayout>
  )
}
