import { AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react'
import { cn } from '@/utils/cn'
import styles from './Alert.module.css'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error'

interface AlertProps {
  variant: AlertVariant
  title?: string
  children: React.ReactNode
}

const icons = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
}

export function Alert({ variant, title, children }: AlertProps) {
  const Icon = icons[variant]

  return (
    <div className={cn(styles.alert, styles[variant])} role="alert">
      <Icon size={20} className={styles.icon} aria-hidden />
      <div className={styles.content}>
        {title && <strong className={styles.title}>{title}</strong>}
        <p className={styles.message}>{children}</p>
      </div>
    </div>
  )
}
