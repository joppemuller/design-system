import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import styles from './Card.module.css'

export type CardVariant = 'default' | 'highlight' | 'horizontal' | 'simple'

interface CardProps {
  variant?: CardVariant
  title?: string
  description?: string
  image?: string
  footer?: ReactNode
  children?: ReactNode
  className?: string
}

export function Card({
  variant = 'default',
  title,
  description,
  image,
  footer,
  children,
  className,
}: CardProps) {
  if (variant === 'simple') {
    return (
      <div className={cn(styles.card, styles.simple, className)}>
        {title && <h3 className={styles.title}>{title}</h3>}
        {description && <p className={styles.description}>{description}</p>}
        {children}
      </div>
    )
  }

  if (variant === 'horizontal') {
    return (
      <div className={cn(styles.card, styles.horizontal, className)}>
        {image && <img src={image} alt="" className={styles.imageHorizontal} />}
        <div className={styles.body}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {description && <p className={styles.description}>{description}</p>}
          {children}
          {footer && <div className={styles.footer}>{footer}</div>}
        </div>
      </div>
    )
  }

  return (
    <div className={cn(styles.card, variant === 'highlight' && styles.highlight, className)}>
      {image && <img src={image} alt="" className={styles.image} />}
      <div className={styles.body}>
        {title && <h3 className={styles.title}>{title}</h3>}
        {description && <p className={styles.description}>{description}</p>}
        {children}
      </div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  )
}
