import { cn } from '@/utils/cn'
import styles from './Avatar.module.css'

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'

interface AvatarProps {
  src?: string
  alt?: string
  initials?: string
  size?: AvatarSize
}

export function Avatar({ src, alt = '', initials, size = 'md' }: AvatarProps) {
  return (
    <div className={cn(styles.avatar, styles[size])} aria-label={alt || initials}>
      {src ? (
        <img src={src} alt={alt} className={styles.image} />
      ) : (
        <span className={styles.initials}>{initials ?? '?'}</span>
      )}
    </div>
  )
}
