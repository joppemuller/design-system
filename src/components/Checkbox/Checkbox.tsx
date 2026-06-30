import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'
import styles from './Checkbox.module.css'

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export function Checkbox({ label, className, id, ...props }: CheckboxProps) {
  const checkboxId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <label htmlFor={checkboxId} className={cn(styles.root, className)}>
      <input type="checkbox" id={checkboxId} className={styles.input} {...props} />
      <span className={styles.box} aria-hidden>
        <Check size={14} className={styles.check} />
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  )
}
