import styles from './Table.module.css'

interface Column<T> {
  key: keyof T
  header: string
}

interface TableProps<T extends Record<string, string>> {
  columns: Column<T>[]
  data: T[]
}

export function Table<T extends Record<string, string>>({ columns, data }: TableProps<T>) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={String(col.key)}>{row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
