import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/app/store'
import { GoogleIcon } from '@/components/icons/GoogleIcon'
import { Button } from '@/components/ui/Button'
import { getGoogleClientId, requestGoogleAccessToken } from '@/lib/googleAuth'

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
        pushToast({
          message: 'Não deu pra entrar com Google. Tente de novo.',
          tone: 'danger',
        })
        return
      }
      navigate('/semana')
    } catch {
      pushToast({
        message: 'Não deu pra entrar com Google. Tente de novo.',
        tone: 'danger',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant="outlined"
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
