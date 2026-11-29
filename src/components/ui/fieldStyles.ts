import { cn } from '@/lib/cn'

/**
 * Regras de interação — "Com borda (campo, chip, opção)"
 * Hover só escurece a borda. Foco = borda primary (não anel offset de botão).
 * Selecionado = primary + primary-soft. Erro = danger.
 */
export const borderedField = cn(
  'rounded-md border bg-fill-1 text-text',
  'border-border',
  'transition-ritmo-quick',
  'hover:border-border-hover',
  'active:border-border-hover',
  'outline-none focus-visible:border-primary',
  'disabled:cursor-not-allowed disabled:text-text-disabled disabled:border-border',
  'data-[selected=true]:border-primary data-[selected=true]:bg-primary-soft',
  'data-[error=true]:border-danger',
)

export const autofillReset = cn(
  '[&:-webkit-autofill]:[-webkit-text-fill-color:var(--color-text)]',
  '[&:-webkit-autofill]:[caret-color:var(--color-text)]',
  '[&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_var(--color-fill-1)]',
  '[&:-webkit-autofill]:hover:shadow-[inset_0_0_0_1000px_var(--color-fill-1)]',
  '[&:-webkit-autofill]:focus:shadow-[inset_0_0_0_1000px_var(--color-fill-1)]',
  '[&:-webkit-autofill]:[transition:background-color_9999s_ease-in-out_0s]',
)
