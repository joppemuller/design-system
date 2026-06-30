import { Avatar } from '@/components/Avatar'
import styles from './AvatarGroup.module.css'

interface AvatarGroupProps {
  users: { initials: string }[]
  max?: number
}

export function AvatarGroup({ users, max = 4 }: AvatarGroupProps) {
  const visible = users.slice(0, max)
  const overflow = users.length - max

  return (
    <div className={styles.group}>
      {visible.map((user, i) => (
        <div key={i} className={styles.item} style={{ zIndex: visible.length - i }}>
          <Avatar initials={user.initials} size="md" />
        </div>
      ))}
      {overflow > 0 && (
        <div className={styles.overflow}>+{overflow}</div>
      )}
    </div>
  )
}
