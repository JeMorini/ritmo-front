import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { icons } from '@/foundations'
import { IconButton } from './IconButton'
import { Input, type InputProps } from './Input'

export type PasswordFieldProps = Omit<InputProps, 'type' | 'rightSlot'>

export function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <Input
      {...props}
      type={visible ? 'text' : 'password'}
      rightSlot={
        <IconButton
          label={visible ? 'Ocultar senha' : 'Mostrar senha'}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? (
            <EyeOff strokeWidth={icons.strokeWidth} className="size-full" />
          ) : (
            <Eye strokeWidth={icons.strokeWidth} className="size-full" />
          )}
        </IconButton>
      }
    />
  )
}
