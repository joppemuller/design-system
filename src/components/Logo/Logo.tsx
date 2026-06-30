import { cn } from '@/utils/cn'
import styles from './Logo.module.css'

interface LogoProps {
  name?: string
  tagline?: string
  src?: string
  alt?: string
  height?: number
  showText?: boolean
  className?: string
}

export function Logo({
  name = 'Brand',
  tagline,
  src,
  alt = 'Logo',
  height = 22,
  showText = false,
  className,
}: LogoProps) {
  return (
    <div className={cn(styles.logo, className)}>
      {src ? (
        <img src={src} alt={alt} className={styles.image} style={{ height }} />
      ) : (
        <div className={styles.mark} aria-hidden />
      )}
      {showText && (
        <div className={styles.text}>
          <span className={styles.name}>{name}</span>
          {tagline && <span className={styles.tagline}>{tagline}</span>}
        </div>
      )}
    </div>
  )
}
