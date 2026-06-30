import { cn } from '@/utils/cn'
import styles from './Tag.module.css'

export type TagVariant = 'default' | 'featured' | 'new'

interface TagProps {
  label: string
  variant?: TagVariant
  onRemove?: () => void
}

export function Tag({ label, variant = 'default', onRemove }: TagProps) {
  return (
    <span className={cn(styles.tag, styles[variant])}>
      {label}
      {onRemove && (
        <button type="button" className={styles.removeBtn} onClick={onRemove} aria-label={`Remove ${label}`}>
          ×
        </button>
      )}
    </span>
  )
}
