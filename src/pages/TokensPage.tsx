import { Link } from 'react-router-dom'
import { TokenTable } from '@/components'
import { Typography } from '@/components'
import styles from './TokensPage.module.css'

export function TokensPage() {
  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Back to overview</Link>
      <Typography variant="display-md" as="h1">Token Reference</Typography>
      <Typography variant="body">
        All CSS custom properties for the active brand. Values update when you switch brands.
      </Typography>
      <TokenTable />
    </div>
  )
}
