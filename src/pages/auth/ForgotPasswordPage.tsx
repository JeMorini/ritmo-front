import { useState, type FormEvent } from 'react'
import { useStore } from '@/app/store'
import { AuthLayout } from '@/components/ui/AuthLayout'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { TextLink } from '@/components/ui/TextLink'

export function ForgotPasswordPage() {
  const { forgotPassword } = useStore()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    const result = await forgotPassword(email)
    setLoading(false)
    if (result.ok) setSent(true)
  }

  if (sent) {
    return (
      <AuthLayout
        title="Link enviado"
        subtitle={`Enviamos um link para ${email || 'seu e-mail'}. Confira a caixa de entrada e o spam.`}
        footer={
          <p className="text-center typo-small text-text-muted">
            <TextLink to="/entrar" tone="primary" className="typo-small">
              Voltar para entrar
            </TextLink>
          </p>
        }
      >
        <Button
          variant="secondary"
          type="button"
          onClick={() => {
            setSent(false)
          }}
        >
          Enviar de novo
        </Button>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Esqueci a senha"
      subtitle="Digite seu e-mail e a gente envia um link para criar uma nova senha."
      footer={
        <p className="text-center typo-small text-text-muted">
          <TextLink to="/entrar" tone="muted" className="typo-small">
            Voltar para entrar
          </TextLink>
        </p>
      }
    >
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
        <Button type="submit" loading={loading} loadingLabel="Enviando...">
          Enviar link
        </Button>
      </form>
    </AuthLayout>
  )
}
