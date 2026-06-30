import { useMemo } from 'react'
import { useBrand } from '@/hooks/useBrand'
import { tokenManifest, getComputedTokenValue } from '@/tokens/manifest'
import styles from './TokenTable.module.css'

export function TokenTable() {
  const { brandId } = useBrand()

  const tokens = useMemo(() => {
    return tokenManifest.map((token) => ({
      ...token,
      value: getComputedTokenValue(token.cssVar),
    }))
  }, [brandId])

  const categories = [...new Set(tokens.map((t) => t.category))]

  return (
    <div className={styles.root}>
      {categories.map((category) => (
        <div key={category} className={styles.category}>
          <h3 className={styles.categoryTitle}>{category}</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>CSS Variable</th>
                <th>Value</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {tokens
                .filter((t) => t.category === category)
                .map((token) => (
                  <tr key={token.cssVar}>
                    <td className={styles.name}>{token.name}</td>
                    <td>
                      <code>{token.cssVar}</code>
                    </td>
                    <td>
                      <span className={styles.valueCell}>
                        {token.category === 'color' || token.category === 'surface' ? (
                          <span
                            className={styles.swatch}
                            style={{ background: `var(${token.cssVar})` }}
                          />
                        ) : null}
                        <code>{token.value || '—'}</code>
                      </span>
                    </td>
                    <td className={styles.desc}>{token.description}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  )
}
