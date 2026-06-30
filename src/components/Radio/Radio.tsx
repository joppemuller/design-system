import { cn } from '@/utils/cn'
import styles from './Radio.module.css'

interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  name: string
}

export function Radio({ label, name, className, id, ...props }: RadioProps) {
  const radioId = id ?? `${name}-${label.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <label htmlFor={radioId} className={cn(styles.root, className)}>
      <input type="radio" id={radioId} name={name} className={styles.input} {...props} />
      <span className={styles.circle} aria-hidden />
      <span className={styles.label}>{label}</span>
    </label>
  )
}

interface RadioGroupProps {
  name: string
  options: { value: string; label: string }[]
  value?: string
  onChange?: (value: string) => void
}

export function RadioGroup({ name, options, value, onChange }: RadioGroupProps) {
  return (
    <div className={styles.group} role="radiogroup">
      {options.map((opt) => (
        <Radio
          key={opt.value}
          name={name}
          label={opt.label}
          value={opt.value}
          checked={value === opt.value}
          onChange={() => onChange?.(opt.value)}
        />
      ))}
    </div>
  )
}
