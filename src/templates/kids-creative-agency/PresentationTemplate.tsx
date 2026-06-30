import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BrandAssetNav } from '@/components/BrandAssetNav'
import { StatBlock } from '@/components/StatBlock'
import { kidsCreativeAgencyMeta } from '@/config/brandMeta'
import styles from './PresentationTemplate.module.css'

const copy = kidsCreativeAgencyMeta.presentation!
const logo = kidsCreativeAgencyMeta.logo!
const logoInverse = kidsCreativeAgencyMeta.logoInverse!

interface SlideProps {
  index: number
  variant?: 'sand' | 'elevated' | 'dark' | 'blue' | 'orange'
  children: ReactNode
  className?: string
}

const slideVariants = {
  sand: styles.slideSand,
  elevated: styles.slideElevated,
  dark: styles.slideDark,
  blue: styles.slideBlue,
  orange: styles.slideOrange,
} as const

function Slide({ index, variant = 'sand', children, className }: SlideProps) {
  return (
    <article
      className={[styles.slide, slideVariants[variant], className].filter(Boolean).join(' ')}
      aria-label={`Slide ${index}`}
    >
      <span className={styles.slideNumber}>{String(index).padStart(2, '0')}</span>
      {children}
    </article>
  )
}

function Eyebrow({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return <span className={[styles.eyebrow, inverse && styles.eyebrowInverse].filter(Boolean).join(' ')}>{children}</span>
}

export function PresentationTemplate() {
  return (
    <div className={styles.page}>
      <div className={styles.backBar}>
        <Link to="/" className={styles.backLink}>
          ← Overview
        </Link>
        <BrandAssetNav />
      </div>

      <header className={styles.deckHeader}>
        <h1 className={styles.deckTitle}>Presentation</h1>
        <p className={styles.deckMeta}>
          10 slides · 16:9 · {copy.deckTitle}
        </p>
      </header>

      <div className={styles.deck}>
        {/* 1 — Title */}
        <Slide index={1} variant="sand" className={styles.slideCover}>
          <div className={styles.coverContent}>
            <img src={logo} alt="Kids" className={styles.coverLogo} />
            <h2 className={styles.display}>{copy.deckTitle}</h2>
            <p className={styles.coverClient}>{copy.clientName}</p>
            <p className={styles.coverDate}>{copy.date}</p>
          </div>
          <div className={styles.coverAccent} aria-hidden />
        </Slide>

        {/* 2 — Agenda */}
        <Slide index={2} variant="elevated">
          <Eyebrow>Agenda</Eyebrow>
          <h2 className={styles.heading}>What we&apos;ll cover</h2>
          <ol className={styles.agendaList}>
            {copy.agenda.map((item) => (
              <li key={item.number} className={styles.agendaItem}>
                <span className={styles.agendaNumber}>{item.number}</span>
                <div>
                  <h3 className={styles.agendaTitle}>{item.title}</h3>
                  <p className={styles.body}>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Slide>

        {/* 3 — About */}
        <Slide index={3} variant="sand">
          <div className={styles.splitLayout}>
            <div className={styles.splitMain}>
              <Eyebrow>{copy.about.eyebrow}</Eyebrow>
              <h2 className={styles.displaySm}>{copy.about.title}</h2>
              <p className={styles.lead}>{copy.about.lead}</p>
            </div>
            <div className={styles.splitAside}>
              <p className={styles.body}>{copy.about.body}</p>
              <div className={styles.tagRow}>
                <span className={styles.tag}>Berlin</span>
                <span className={styles.tag}>Zurich</span>
                <span className={styles.tag}>Melbourne</span>
              </div>
            </div>
          </div>
        </Slide>

        {/* 4 — Challenge */}
        <Slide index={4} variant="dark">
          <Eyebrow inverse>{copy.challenge.eyebrow}</Eyebrow>
          <h2 className={styles.headingInverse}>{copy.challenge.title}</h2>
          <ul className={styles.bulletList}>
            {copy.challenge.points.map((point) => (
              <li key={point} className={styles.bulletItem}>
                <span className={styles.bulletMarker} aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </Slide>

        {/* 5 — Approach */}
        <Slide index={5} variant="elevated">
          <Eyebrow>{copy.approach.eyebrow}</Eyebrow>
          <h2 className={styles.heading}>{copy.approach.title}</h2>
          <div className={styles.stepsGrid}>
            {copy.approach.steps.map((step) => (
              <div key={step.number} className={styles.stepCard}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.body}>{step.description}</p>
              </div>
            ))}
          </div>
        </Slide>

        {/* 6 — Services */}
        <Slide index={6} variant="sand">
          <Eyebrow>Services</Eyebrow>
          <h2 className={styles.heading}>What we deliver</h2>
          <div className={styles.servicesGrid}>
            {copy.services.map((service) => (
              <div key={service.number} className={styles.serviceCard}>
                <span className={styles.serviceNumber}>{service.number}</span>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.body}>{service.description}</p>
              </div>
            ))}
          </div>
        </Slide>

        {/* 7 — Case study */}
        <Slide index={7} variant="blue">
          <div className={styles.caseLayout}>
            <div className={styles.caseMain}>
              <Eyebrow inverse>{copy.caseStudy.eyebrow}</Eyebrow>
              <h2 className={styles.headingInverse}>{copy.caseStudy.title}</h2>
              <div className={styles.caseMeta}>
                <span className={styles.caseClient}>{copy.caseStudy.client}</span>
                <span className={styles.caseCategory}>{copy.caseStudy.category}</span>
              </div>
              <p className={styles.leadInverse}>{copy.caseStudy.challenge}</p>
              <p className={styles.bodyInverse}>{copy.caseStudy.result}</p>
            </div>
            <div className={styles.caseStats}>
              {copy.caseStudy.metrics.map((metric) => (
                <StatBlock key={metric.label} figure={metric.figure} label={metric.label} inverse />
              ))}
            </div>
          </div>
        </Slide>

        {/* 8 — Team */}
        <Slide index={8} variant="elevated">
          <Eyebrow>{copy.team.eyebrow}</Eyebrow>
          <h2 className={styles.heading}>{copy.team.title}</h2>
          <div className={styles.teamGrid}>
            {copy.team.members.map((member) => (
              <div key={member.name} className={styles.teamCard}>
                <div className={styles.teamAvatar} aria-hidden />
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.body}>{member.role}</p>
              </div>
            ))}
          </div>
        </Slide>

        {/* 9 — Results */}
        <Slide index={9} variant="sand">
          <Eyebrow>{copy.results.eyebrow}</Eyebrow>
          <h2 className={styles.heading}>{copy.results.title}</h2>
          <div className={styles.statsGrid}>
            {copy.results.stats.map((stat) => (
              <StatBlock key={stat.label} figure={stat.figure} label={stat.label} />
            ))}
          </div>
        </Slide>

        {/* 10 — Thank you */}
        <Slide index={10} variant="orange" className={styles.slideClosing}>
          <div className={styles.closingContent}>
            <img src={logoInverse} alt="Kids" className={styles.closingLogo} />
            <h2 className={styles.displayInverse}>{copy.closing.title}</h2>
            <p className={styles.leadInverse}>{copy.closing.subtitle}</p>
            <div className={styles.closingContact}>
              <a href={`mailto:${copy.closing.email}`} className={styles.contactLink}>
                {copy.closing.email}
              </a>
              <span className={styles.contactDivider} aria-hidden>·</span>
              <span className={styles.contactWeb}>{copy.closing.website}</span>
            </div>
          </div>
        </Slide>
      </div>
    </div>
  )
}
