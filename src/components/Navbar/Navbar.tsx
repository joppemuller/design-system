import { cn } from '@/utils/cn'
import styles from './Navbar.module.css'

interface NavItem {
  label: string
  href: string
  active?: boolean
}

interface NavbarProps {
  brand?: string
  items: NavItem[]
}

export function Navbar({ brand = 'Brand', items }: NavbarProps) {
  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <span className={styles.brand}>{brand}</span>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className={cn(styles.link, item.active && styles.active)}
              aria-current={item.active ? 'page' : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
