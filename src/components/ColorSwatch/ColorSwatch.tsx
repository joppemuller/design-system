import styles from './ColorSwatch.module.css'

interface SwatchProps {
  name: string
  cssVar: string
}

function Swatch({ name, cssVar }: SwatchProps) {
  return (
    <div className={styles.swatch}>
      <div className={styles.color} style={{ background: `var(${cssVar})` }} />
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        <code className={styles.var}>{cssVar}</code>
      </div>
    </div>
  )
}

interface ColorSwatchGroupProps {
  title: string
  swatches: SwatchProps[]
}

function ColorSwatchGroup({ title, swatches }: ColorSwatchGroupProps) {
  return (
    <div className={styles.group}>
      <h4 className={styles.groupTitle}>{title}</h4>
      <div className={styles.grid}>
        {swatches.map((s) => (
          <Swatch key={s.cssVar} {...s} />
        ))}
      </div>
    </div>
  )
}

export function ColorSwatch() {
  return (
    <div className={styles.root}>
      <ColorSwatchGroup
        title="Brand"
        swatches={[
          { name: 'Primary', cssVar: '--color-brand-primary' },
          { name: 'Primary Hover', cssVar: '--color-brand-primary-hover' },
          { name: 'Secondary', cssVar: '--color-brand-secondary' },
          { name: 'Accent', cssVar: '--color-brand-accent' },
        ]}
      />
      <ColorSwatchGroup
        title="Neutral"
        swatches={[
          { name: '50', cssVar: '--color-neutral-50' },
          { name: '200', cssVar: '--color-neutral-200' },
          { name: '400', cssVar: '--color-neutral-400' },
          { name: '600', cssVar: '--color-neutral-600' },
          { name: '800', cssVar: '--color-neutral-800' },
          { name: '950', cssVar: '--color-neutral-950' },
        ]}
      />
      <ColorSwatchGroup
        title="Semantic"
        swatches={[
          { name: 'Info', cssVar: '--color-semantic-info' },
          { name: 'Success', cssVar: '--color-semantic-success' },
          { name: 'Warning', cssVar: '--color-semantic-warning' },
          { name: 'Error', cssVar: '--color-semantic-error' },
        ]}
      />
    </div>
  )
}
