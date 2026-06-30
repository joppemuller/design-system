import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/utils/cn'
import styles from './Toast.module.css'
import type { AlertVariant } from '@/components/Alert'

interface ToastProps {
  variant: AlertVariant
  message: string
  onClose: () => void
  duration?: number
}

export function Toast({ variant, message, onClose, duration = 4000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <div className={cn(styles.toast, styles[variant])} role="status">
      <span>{message}</span>
      <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Dismiss notification">
        <X size={16} />
      </button>
    </div>
  )
}

interface ToastContainerProps {
  children: React.ReactNode
}

export function ToastContainer({ children }: ToastContainerProps) {
  return <div className={styles.container}>{children}</div>
}
