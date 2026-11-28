import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Label } from './Label'
import { autofillReset, borderedField } from './fieldStyles'

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: boolean
  hint?: string
  rightSlot?: ReactNode
}

export function Input({
  label,
  error = false,
  hint,
  rightSlot,
  className,
  id,
  disabled,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className="flex w-full flex-col gap-2">
      <Label htmlFor={inputId}>{label}</Label>
      <div className="relative">
        <input
          id={inputId}
          disabled={disabled}
          data-error={error || undefined}
          className={cn(
            borderedField,
            autofillReset,
            'h-12 w-full px-4 typo-body',
            'placeholder:text-text-placeholder',
            '[&::-ms-reveal]:hidden [&::-ms-clear]:hidden',
            '[&::-webkit-credentials-auto-fill-button]:hidden',
            '[&::-webkit-strong-password-auto-fill-button]:hidden',
            rightSlot ? 'pr-12' : null,
            className,
          )}
          {...props}
        />
        {rightSlot ? (
          <div className="absolute inset-y-0 right-1 flex items-center">{rightSlot}</div>
        ) : null}
      </div>
      {hint ? (
        <p className={`typo-caption ${error ? 'text-danger' : 'text-text-muted'}`}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
