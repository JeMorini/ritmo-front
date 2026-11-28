import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/cn'

type TextLinkTone = 'muted' | 'primary'

export type TextLinkProps = LinkProps & {
  tone?: TextLinkTone
}

const tones: Record<TextLinkTone, string> = {
  muted: 'text-text-muted hover:text-text',
  primary: 'text-primary-text hover:text-primary-hover',
}

export function TextLink({
  tone = 'muted',
  className,
  ...props
}: TextLinkProps) {
  return (
    <Link
      className={cn(
        'typo-caption underline underline-offset-2 transition-ritmo-quick',
        'rounded-sm focus-visible:focus-ring',
        tones[tone],
        className,
      )}
      {...props}
    />
  )
}
