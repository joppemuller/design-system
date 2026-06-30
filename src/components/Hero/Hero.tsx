import { Button } from '@/components/Button'
import { Typography } from '@/components/Typography'
import styles from './Hero.module.css'

interface HeroProps {
  eyebrow?: string
  title: string
  description: string
  ctaLabel?: string
  onCta?: () => void
}

export function Hero({ eyebrow, title, description, ctaLabel = 'Get started', onCta }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        {eyebrow && <Typography variant="eyebrow">{eyebrow}</Typography>}
        <Typography variant="display-lg" as="h1">
          {title}
        </Typography>
        <Typography variant="body">{description}</Typography>
        <div className={styles.actions}>
          <Button variant="primary" size="lg" onClick={onCta}>
            {ctaLabel}
          </Button>
          <Button variant="outline" size="lg">
            Learn more
          </Button>
        </div>
      </div>
      <div className={styles.visual} aria-hidden />
    </section>
  )
}
