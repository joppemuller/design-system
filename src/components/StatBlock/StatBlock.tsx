import { cn } from '@/utils/cn'
import styles from './StatBlock.module.css'

interface StatBlockProps {
  figure: string
  label: string
  inverse?: boolean
}

export function StatBlock({ figure, label, inverse = false }: StatBlockProps) {
  return (
    <div className={cn(styles.stat, inverse && styles.inverse)}>
      <div className={styles.figure}>{figure}</div>
      <div className={styles.label}>{label}</div>
    </div>
  )
}
