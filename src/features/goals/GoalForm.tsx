import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Stepper } from '@/components/ui/Stepper'

function errorMessage(code: string, name: string) {
  switch (code) {
    case 'nome-vazio':
      return 'Dê um nome para a meta.'
    case 'nome-repetido':
      return `Você já tem a meta "${name.trim()}". Use outro nome.`
    case 'numero-fora':
      return 'A quantidade precisa ser de 1 a 7.'
    case 'nao-salvou':
      return 'Não deu pra salvar a meta. Confira a conexão e tente de novo.'
    default:
      return 'Não deu pra salvar. Tente de novo.'
  }
}

export function GoalForm({
  initialName = '',
  initialTarget = 3,
  alreadyDone = 0,
  submitLabel = 'Salvar',
  loading,
  onSubmit,
  onCancel,
}: {
  initialName?: string
  initialTarget?: number
  /** Figma · editar · quantidade menor que o já feito */
  alreadyDone?: number
  submitLabel?: string
  loading?: boolean
  onSubmit: (
    name: string,
    target: number,
  ) => Promise<{ ok: true } | { ok: false; error: string }>
  onCancel: () => void
}) {
  const [name, setName] = useState(initialName)
  const [target, setTarget] = useState(initialTarget)
  const [error, setError] = useState<string | null>(null)
  /** Nome que gerou nome-repetido — evita `""` se o usuário apagar o campo */
  const [errorName, setErrorName] = useState('')
  const canSave = name.trim().length > 0
  const belowDone = alreadyDone > 0 && target < alreadyDone

  function clearError() {
    setError(null)
    setErrorName('')
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    clearError()
    if (!name.trim()) {
      setError('nome-vazio')
      return
    }
    if (target < 1 || target > 7) {
      setError('numero-fora')
      return
    }
    const result = await onSubmit(name, target)
    if (!result.ok) {
      setError(result.error)
      if (result.error === 'nome-repetido') setErrorName(name.trim())
    }
  }

  return (
    <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit}>
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
        <Input
          label="Qual a atividade?"
          name="name"
          placeholder="Meditar, nadar, ler..."
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            // Qualquer edição limpa erro de nome (vazio / repetido)
            if (error === 'nome-vazio' || error === 'nome-repetido') clearError()
          }}
          error={error === 'nome-vazio' || error === 'nome-repetido'}
          hint={
            error === 'nome-vazio' || error === 'nome-repetido'
              ? errorMessage(error, errorName || name)
              : undefined
          }
        />

        <div className="flex flex-col gap-2">
          <p className="typo-small-strong text-text">Quantas vezes por semana?</p>
          <Stepper
            value={target}
            onChange={(value) => {
              setTarget(value)
              if (error === 'numero-fora') clearError()
            }}
            error={error === 'numero-fora'}
          />
          {error === 'numero-fora' ? (
            <p className="typo-caption text-danger">
              {errorMessage(error, name)}
            </p>
          ) : null}
          {belowDone ? (
            <p className="typo-caption text-text-muted">
              Você já marcou {alreadyDone}{' '}
              {alreadyDone === 1 ? 'vez' : 'vezes'} nesta semana. Com {target}, a
              meta fica fechada até domingo.
            </p>
          ) : null}
        </div>

        {error === 'nao-salvou' ? (
          <p className="typo-caption text-danger">
            {errorMessage(error, name)}
          </p>
        ) : null}
      </div>

      <div className="mt-6 grid shrink-0 grid-cols-2 gap-3 pt-2">
        <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
          Cancelar
        </Button>
        <Button
          type="submit"
          size="sm"
          disabled={!canSave}
          loading={loading}
          loadingLabel="Salvando..."
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
