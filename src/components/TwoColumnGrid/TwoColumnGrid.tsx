import type { ReactNode } from 'react'
import styles from './TwoColumnGrid.module.css'

interface TwoColumnGridProps {
  children: ReactNode
  ratio?: '1:1' | '2:1' | '1:2'
}

export function TwoColumnGrid({ children, ratio = '1:1' }: TwoColumnGridProps) {
  return (
    <div className={styles.grid} data-ratio={ratio}>
      {children}
    </div>
  )
}
