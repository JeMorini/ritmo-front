import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/app/store'
import { GoogleIcon } from '@/components/icons/GoogleIcon'
import { Button } from '@/components/ui/Button'
import { getGoogleClientId, requestGoogleAccessToken } from '@/lib/googleAuth'

function googleErrorMessage(err: unknown) {
  const code = err instanceof Error ? err.message : ''
  if (
    code.includes('popup_closed') ||
    code.includes('access_denied') ||
    code.includes('google-cancelado') ||
    code.includes('popup_closed_by_user')
  ) {
    return 'O login com Google foi cancelado. Tente de novo ou entre com e-mail.'
  }
  return 'Não deu pra entrar com o Google agora. Tente de novo em instantes.'
}

export function GoogleButton() {
  const navigate = useNavigate()
  const { loginWithGoogle, pushToast } = useStore()
  const [loading, setLoading] = useState(false)

  async function onClick() {
    if (!getGoogleClientId()) {
      pushToast({
        message: 'Login com Google ainda não está configurado.',
        tone: 'danger',
      })
      return
    }

    setLoading(true)
    try {
      const accessToken = await requestGoogleAccessToken()
      const result = await loginWithGoogle(accessToken)
      if (!result.ok) {
        if (result.error === 'sem-conexao') {
          pushToast({
            message: 'Sem conexão. Confira a internet e tente de novo.',
            tone: 'danger',
          })
          return
        }
        pushToast({
          message: 'Não deu pra entrar com o Google agora. Tente de novo em instantes.',
          tone: 'danger',
        })
        return
      }
      navigate('/semana')
    } catch (err) {
      pushToast({
        message: googleErrorMessage(err),
        tone: 'danger',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant={loading ? 'primary' : 'outlined'}
      leftIcon={<GoogleIcon />}
      type="button"
      loading={loading}
      loadingLabel="Entrando..."
      onClick={() => void onClick()}
    >
      Continuar com Google
    </Button>
  )
}
