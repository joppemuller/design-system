import type { ReactNode } from 'react'
import styles from './ComponentShowcase.module.css'

interface ComponentShowcaseProps {
  label: string
  children: ReactNode
  hint?: string
}

export function ComponentShowcase({ label, children, hint }: ComponentShowcaseProps) {
  return (
    <div className={styles.showcase}>
      <div className={styles.labelRow}>
        <span className={styles.label}>{label}</span>
        {hint && <code className={styles.hint}>{hint}</code>}
      </div>
      <div className={styles.preview}>{children}</div>
    </div>
  )
}

interface ShowcaseGridProps {
  children: ReactNode
  columns?: 1 | 2 | 3 | 4
}

export function ShowcaseGrid({ children, columns = 2 }: ShowcaseGridProps) {
  return (
    <div className={styles.grid} style={{ '--cols': columns } as React.CSSProperties}>
      {children}
    </div>
  )
}
