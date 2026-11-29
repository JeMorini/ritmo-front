/**
 * Fundações do Ritmo — constantes espelhadas dos tokens CSS.
 * Use as classes utilitárias no JSX; estes valores servem para JS (motion, layout).
 */

export const colors = {
  text: 'var(--color-text)',
  textMuted: 'var(--color-text-muted)',
  textPlaceholder: 'var(--color-text-placeholder)',
  textSubtle: 'var(--color-text-subtle)',
  textDisabled: 'var(--color-text-disabled)',
  onPrimary: 'var(--color-on-primary)',
  onDanger: 'var(--color-on-danger)',
  bg: 'var(--color-bg)',
  surface: 'var(--color-surface)',
  fill1: 'var(--color-fill-1)',
  fill2: 'var(--color-fill-2)',
  overlay: 'var(--color-overlay)',
  border: 'var(--color-border)',
  borderHover: 'var(--color-border-hover)',
  divider: 'var(--color-divider)',
  /** Figma · linhas da lista Suas metas */
  hairline: 'var(--color-hairline)',
  tintHoverSoft: 'var(--color-tint-hover-soft)',
  tintSelected: 'var(--color-tint-selected)',
  tintPressed: 'var(--color-tint-pressed)',
  primary: 'var(--color-primary)',
  primaryHover: 'var(--color-primary-hover)',
  primaryPressed: 'var(--color-primary-pressed)',
  primarySoft: 'var(--color-primary-soft)',
  primaryText: 'var(--color-primary-text)',
  focus: 'var(--color-focus)',
  danger: 'var(--color-danger)',
  /** Figma #281010 */
  dangerBg: 'var(--color-danger-bg)',
  /** Figma #1A220E */
  successBg: 'var(--color-success-bg)',
} as const

export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const

export const radius = {
  sm: 6,
  md: 12,
  xl: 16,
  full: 999,
} as const

export const motion = {
  ease: 'cubic-bezier(0.2, 0, 0, 1)',
  quick: 150,
  fast: 250,
  medium: 350,
  /** Fechar drawer/sheet usa fast (250ms), abrir usa medium (350ms). */
  drawerOpen: 350,
  drawerClose: 250,
} as const

export const layout = {
  desktopWidth: 1440,
  contentWidth: 480,
  drawerWidth: 400,
  pageTop: 40,
  pageXMobile: 20,
} as const

export const icons = {
  /** Lucide stroke padrão do sistema */
  strokeWidth: 1.5,
  sizeInText: 16,
  sizeButton: 20,
} as const

export const typography = {
  display: { size: 28, lineHeight: 36, weight: 600 },
  title: { size: 20, lineHeight: 28, weight: 600 },
  titleSm: { size: 18, lineHeight: 24, weight: 500 },
  body: { size: 16, lineHeight: 24, weight: 400 },
  bodyStrong: { size: 16, lineHeight: 24, weight: 500 },
  small: { size: 14, lineHeight: 20, weight: 400 },
  smallStrong: { size: 14, lineHeight: 20, weight: 500 },
  caption: { size: 12, lineHeight: 16, weight: 400 },
} as const

/** Regras de escrita (UX writing) */
export const copy = {
  locale: 'pt-BR',
  tone: 'você',
  /** Botões começam com verbo. */
  buttonVerbFirst: true,
} as const
