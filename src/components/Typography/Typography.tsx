import { cn } from '@/utils/cn'
import styles from './Typography.module.css'

export type TypographyVariant =
  | 'eyebrow'
  | 'display-xl'
  | 'display-lg'
  | 'display-md'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body'
  | 'small'
  | 'blockquote'
  | 'link'

interface TypographyProps {
  variant: TypographyVariant
  as?: keyof React.JSX.IntrinsicElements
  children: React.ReactNode
  className?: string
  href?: string
}

const defaultElements: Record<TypographyVariant, keyof React.JSX.IntrinsicElements> = {
  eyebrow: 'span',
  'display-xl': 'h1',
  'display-lg': 'h1',
  'display-md': 'h2',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  small: 'span',
  blockquote: 'blockquote',
  link: 'a',
}

export function Typography({ variant, as, children, className, href }: TypographyProps) {
  const Component = as ?? defaultElements[variant]

  if (variant === 'link') {
    return (
      <a href={href ?? '#'} className={cn(styles.typography, styles[variant], className)}>
        {children}
      </a>
    )
  }

  return (
    <Component className={cn(styles.typography, styles[variant], className)}>
      {children}
    </Component>
  )
}
