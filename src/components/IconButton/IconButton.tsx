import type { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'
import styles from './IconButton.module.css'

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon
  label: string
  variant?: 'ghost' | 'outline' | 'primary'
  size?: 'sm' | 'md' | 'lg'
}

export function IconButton({
  icon: Icon,
  label,
  variant = 'ghost',
  size = 'md',
  className,
  ...props
}: IconButtonProps) {
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 22 : 18

  return (
    <button
      type="button"
      className={cn(styles.button, styles[variant], styles[size], className)}
      aria-label={label}
      {...props}
    >
      <Icon size={iconSize} aria-hidden />
    </button>
  )
}
