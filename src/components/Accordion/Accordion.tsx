import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import styles from './Accordion.module.css'

interface AccordionItem {
  title: string
  content: string
}

interface AccordionProps {
  items: AccordionItem[]
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className={styles.accordion}>
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={item.title} className={styles.item}>
            <button
              type="button"
              className={styles.trigger}
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              {item.title}
              <ChevronDown size={18} className={cn(styles.chevron, isOpen && styles.chevronOpen)} />
            </button>
            {isOpen && (
              <div className={styles.panel}>
                <p>{item.content}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
