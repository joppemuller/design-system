import { Typography } from '@/components/Typography'
import styles from './TypeSpecimen.module.css'

export function TypeSpecimen() {
  return (
    <div className={styles.root}>
      <div className={styles.specimen}>
        <span className={styles.role}>Display</span>
        <p className={styles.displaySample} style={{ fontFamily: 'var(--font-display)' }}>
          Aa Bb Cc 123
        </p>
        <code className={styles.fontVar}>--font-display</code>
      </div>
      <div className={styles.specimen}>
        <span className={styles.role}>Body</span>
        <p className={styles.bodySample} style={{ fontFamily: 'var(--font-body)' }}>
          The quick brown fox jumps over the lazy dog.
        </p>
        <code className={styles.fontVar}>--font-body</code>
      </div>
      <div className={styles.specimen}>
        <span className={styles.role}>Mono</span>
        <p className={styles.monoSample} style={{ fontFamily: 'var(--font-mono)' }}>
          const token = 'value';
        </p>
        <code className={styles.fontVar}>--font-mono</code>
      </div>
      <div className={styles.scale}>
        <Typography variant="display-xl">Display XL</Typography>
        <Typography variant="display-lg">Display LG</Typography>
        <Typography variant="display-md">Display MD</Typography>
        <Typography variant="h1">Heading 1</Typography>
        <Typography variant="h2">Heading 2</Typography>
        <Typography variant="h3">Heading 3</Typography>
        <Typography variant="h4">Heading 4</Typography>
        <Typography variant="body">Body text for paragraphs and general content.</Typography>
        <Typography variant="small">Small text for captions and metadata.</Typography>
        <Typography variant="eyebrow">Eyebrow Label</Typography>
      </div>
    </div>
  )
}
