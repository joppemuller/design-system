import { cn } from '@/utils/cn'
import styles from './Toggle.module.css'

interface ToggleProps {
  label: string
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  id?: string
}

export function Toggle({ label, checked = false, onChange, disabled, id }: ToggleProps) {
  const toggleId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <label htmlFor={toggleId} className={cn(styles.root, disabled && styles.disabled)}>
      <input
        type="checkbox"
        role="switch"
        id={toggleId}
        className={styles.input}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        aria-checked={checked}
      />
      <span className={styles.track} aria-hidden>
        <span className={styles.thumb} />
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  )
}
