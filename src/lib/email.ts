/** Validação simples alinhada ao hint do Figma de auth */
export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export const EMAIL_HINT = 'Digite um e-mail válido, como nome@email.com'
