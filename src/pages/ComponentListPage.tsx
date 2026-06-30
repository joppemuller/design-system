import { Link } from 'react-router-dom'
import { componentRegistry } from '@/config/sections'
import { Typography } from '@/components'
import styles from './ComponentListPage.module.css'

export function ComponentListPage() {
  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Back to overview</Link>
      <Typography variant="display-md" as="h1">Components</Typography>
      <Typography variant="body">
        Select a component for focused review with variant controls and token usage.
      </Typography>
      <div className={styles.grid}>
        {componentRegistry.map((comp) => (
          <Link key={comp.id} to={`/components/${comp.id}`} className={styles.card}>
            <span className={styles.name}>{comp.name}</span>
            <span className={styles.desc}>{comp.description}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
