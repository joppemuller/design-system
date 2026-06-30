import { cn } from '@/utils/cn'
import styles from './Badge.module.css'

export type BadgeVariant =
  | 'default'
  | 'brand'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'neutral'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
}

export function Badge({ variant = 'default', children }: BadgeProps) {
  return <span className={cn(styles.badge, styles[variant])}>{children}</span>
}
