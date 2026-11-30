import { useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useStore } from '@/app/store'
import { AuthStatusIcon } from '@/components/auth/AuthStatusIcon'
import { AuthLayout } from '@/components/ui/AuthLayout'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { TextLink } from '@/components/ui/TextLink'
import { icons } from '@/foundations'
import { EMAIL_HINT, isValidEmail } from '@/lib/email'

const RESEND_SECONDS = 60

export function ForgotPasswordPage() {
  const { forgotPassword } = useStore()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [offline, setOffline] = useState(false)
  const [cooldown, setCooldown] = useState(0)
  const [emailError, setEmailError] = useState(false)

  useEffect(() => {
    if (cooldown <= 0) return
    const id = window.setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => window.clearTimeout(id)
  }, [cooldown])

  async function sendLink() {
    if (!isValidEmail(email)) {
      setEmailError(true)
      return false
    }
    setLoading(true)
    setOffline(false)
    const result = await forgotPassword(email)
    setLoading(false)
    if (!result.ok) {
      if (result.error === 'sem-conexao') setOffline(true)
      return false
    }
    setSent(true)
    setCooldown(RESEND_SECONDS)
    return true
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    await sendLink()
  }

  if (sent) {
    const mm = String(Math.floor(cooldown / 60))
    const ss = String(cooldown % 60).padStart(2, '0')
    return (
      <AuthLayout
        showLogo={false}
        vCenter
        align="start"
        icon={<AuthStatusIcon tone="primary" />}
        title="Confira seu e-mail"
        subtitle={
          <>
            Se existir uma conta com{' '}
            <span className="text-text">{email}</span>, você vai receber um
            link em alguns minutos. Ele vale por 1 hora.
          </>
        }
        footer={
          <p className="text-center typo-small text-text-muted">
            Lembrou a senha?{' '}
            <TextLink to="/entrar" tone="primary" className="typo-small">
              Voltar para entrar
            </TextLink>
          </p>
        }
      >
        <div className="flex w-full flex-col gap-4">
          {offline ? (
            <Banner>Sem conexão. Confira a internet e tente de novo.</Banner>
          ) : null}
          <Button
            variant="secondary"
            type="button"
            disabled={cooldown > 0 || loading}
            loading={loading}
            loadingLabel="Enviando..."
            onClick={() => void sendLink()}
          >
            {cooldown > 0 ? `Reenviar em ${mm}:${ss}` : 'Reenviar link'}
          </Button>
          <p className="text-center typo-caption text-text-muted">
            Não chegou? Olhe a caixa de spam ou promoções.
          </p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      showLogo={false}
      vCenter
      title="Esqueceu a senha?"
      subtitle="Digite o e-mail da sua conta e mandamos um link para criar uma nova."
      top={
        <TextLink
          to="/entrar"
          tone="muted"
          className="inline-flex items-center gap-2 typo-caption no-underline hover:underline"
        >
          <ArrowLeft strokeWidth={icons.strokeWidth} className="size-4" />
          Voltar para entrar
        </TextLink>
      }
    >
      <form className="flex flex-col gap-5" onSubmit={onSubmit}>
        {offline ? (
          <Banner>Sem conexão. Confira a internet e tente de novo.</Banner>
        ) : null}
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
        <Button type="submit" loading={loading} loadingLabel="Enviando...">
          Enviar link
        </Button>
      </form>
    </AuthLayout>
  )
}
