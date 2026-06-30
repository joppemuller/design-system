import type { ReactNode } from 'react'
import styles from './AutoGrid.module.css'

interface AutoGridProps {
  children: ReactNode
  minWidth?: string
}

export function AutoGrid({ children, minWidth = '16rem' }: AutoGridProps) {
  return (
    <div className={styles.grid} style={{ '--min-width': minWidth } as React.CSSProperties}>
      {children}
    </div>
  )
}
