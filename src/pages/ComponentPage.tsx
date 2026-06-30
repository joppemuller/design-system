import { Link, useParams } from 'react-router-dom'
import { getComputedTokenValue } from '@/tokens/manifest'
import { componentRegistry } from '@/config/sections'
import { Typography } from '@/components'
import { componentDemos } from './componentDemos'
import styles from './ComponentPage.module.css'

export function ComponentPage() {
  const { id } = useParams<{ id: string }>()
  const meta = componentRegistry.find((c) => c.id === id)
  const Demo = id ? componentDemos[id] : undefined

  if (!meta || !Demo) {
    return (
      <div className={styles.page}>
        <Link to="/components" className={styles.back}>← All components</Link>
        <Typography variant="h2">Component not found</Typography>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <Link to="/components" className={styles.back}>← All components</Link>

      <div className={styles.layout}>
        <div className={styles.main}>
          <Typography variant="display-md" as="h1">{meta.name}</Typography>
          <Typography variant="body">{meta.description}</Typography>

          <div className={styles.demo}>
            <Demo />
          </div>
        </div>

        <aside className={styles.sidebar}>
          <h3 className={styles.sidebarTitle}>Used tokens</h3>
          <ul className={styles.tokenList}>
            {meta.tokens.map((token) => (
              <li key={token}>
                <code>{token}</code>
                <span className={styles.tokenValue}>{getComputedTokenValue(token) || '—'}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}
