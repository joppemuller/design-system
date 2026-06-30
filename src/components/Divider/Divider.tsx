import { cn } from '@/utils/cn'
import styles from './Divider.module.css'

interface DividerProps {
  label?: string
  className?: string
}

export function Divider({ label, className }: DividerProps) {
  if (label) {
    return (
      <div className={cn(styles.labeled, className)} role="separator">
        <span className={styles.line} />
        <span className={styles.label}>{label}</span>
        <span className={styles.line} />
      </div>
    )
  }

  return <hr className={cn(styles.divider, className)} />
}
