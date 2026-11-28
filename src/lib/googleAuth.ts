const GIS_SRC = 'https://accounts.google.com/gsi/client'

type GoogleTokenClient = {
  requestAccessToken: (override?: { prompt?: string }) => void
}

type GoogleAccounts = {
  oauth2: {
    initTokenClient: (config: {
      client_id: string
      scope: string
      callback: (response: { access_token?: string; error?: string }) => void
      error_callback?: (error: { type?: string; message?: string }) => void
    }) => GoogleTokenClient
  }
}

declare global {
  interface Window {
    google?: { accounts: GoogleAccounts }
  }
}

let gisLoading: Promise<void> | null = null

function loadGis() {
  if (window.google?.accounts?.oauth2) return Promise.resolve()
  if (gisLoading) return gisLoading

  gisLoading = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${GIS_SRC}"]`)
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('gis-load-failed')))
      return
    }
    const script = document.createElement('script')
    script.src = GIS_SRC
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('gis-load-failed'))
    document.head.appendChild(script)
  })

  return gisLoading
}

export function getGoogleClientId() {
  return import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() || ''
}

/** Abre o seletor do Google e devolve o access token. */
export async function requestGoogleAccessToken() {
  const clientId = getGoogleClientId()
  if (!clientId) throw new Error('google-nao-configurado')

  await loadGis()
  const oauth2 = window.google?.accounts?.oauth2
  if (!oauth2) throw new Error('gis-indisponivel')

  return new Promise<string>((resolve, reject) => {
    const client = oauth2.initTokenClient({
      client_id: clientId,
      scope: 'openid email profile',
      callback: (response) => {
        if (response.error || !response.access_token) {
          reject(new Error(response.error || 'google-cancelado'))
          return
        }
        resolve(response.access_token)
      },
      error_callback: (error) => {
        reject(new Error(error.message || error.type || 'google-erro'))
      },
    })
    client.requestAccessToken({ prompt: 'select_account' })
  })
}
