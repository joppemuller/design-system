import { Link } from 'react-router-dom'
import { BrandAssetNav } from '@/components/BrandAssetNav'
import { Avatar } from '@/components/Avatar'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Tag } from '@/components/Tag'
import { kidsCreativeAgencyMeta } from '@/config/brandMeta'
import styles from './WebsiteTemplate.module.css'

const copy = kidsCreativeAgencyMeta.website
const logo = kidsCreativeAgencyMeta.logo
const logoInverse = kidsCreativeAgencyMeta.logoInverse

const accentColors: Record<string, string> = {
  blue: 'var(--color-brand-blue)',
  orange: 'var(--color-brand-orange)',
  pink: 'var(--color-brand-pink)',
}

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <header className={styles.sectionIntro}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {description && <p className={styles.sectionDescription}>{description}</p>}
    </header>
  )
}

export function WebsiteTemplate() {
  return (
    <div className={styles.page}>
      <div className={styles.backBar}>
        <Link to="/" className={styles.backLink}>
          ← Overview
        </Link>
        <BrandAssetNav />
      </div>

      <header className={styles.siteHeader}>
        <div className={styles.inner}>
          <nav className={styles.nav} aria-label="Site navigation">
            <img src={logo} alt="Kids" className={styles.navLogo} />
            <div className={styles.navLinks}>
              {copy.nav.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
            <Button variant="primary" size="md" className={styles.navCta}>
              {copy.ctaPrimary}
            </Button>
          </nav>
        </div>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.inner}>
          <div className={styles.heroCopy}>
            <h1 className={styles.display}>{copy.heroTitle}</h1>
            <p className={styles.lead}>{copy.heroDescription}</p>
            <div className={styles.actions}>
              <Button variant="primary" size="md">
                {copy.ctaPrimary}
              </Button>
              <Button variant="outline" size="md">
                {copy.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.services} id="services">
        <div className={styles.inner}>
          <SectionIntro eyebrow="Services" title="What we do" />
          <div className={styles.cardGrid}>
            {copy.services.map((service) => (
              <Card key={service.number} variant="simple" className={styles.serviceCard}>
                <span className={styles.cardEyebrow}>{service.number}</span>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardLead}>{service.subtitle}</p>
                <p className={styles.cardBody}>{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.about} id="about">
        <div className={styles.inner}>
          <SectionIntro
            eyebrow={copy.about.eyebrow}
            title={copy.about.standForTitle}
            description={copy.about.lead}
          />
          <p className={styles.sectionDescription}>{copy.about.body}</p>
          <p className={styles.sectionDescription}>{copy.about.standForIntro}</p>

          <div className={styles.cardGrid}>
            {copy.values.map((value) => (
              <Card key={value.title} variant="highlight" className={styles.valueCard}>
                <h3 className={styles.cardTitle}>{value.title}</h3>
                <p className={styles.cardBody}>{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.team} id="team">
        <div className={styles.inner}>
          <SectionIntro
            eyebrow={copy.team.eyebrow}
            title={copy.team.title}
            description={copy.team.description}
          />
          <div className={styles.teamGrid}>
            {copy.team.members.map((member) => (
              <article key={member.name + member.role} className={styles.teamCard}>
                <Avatar initials={member.initials} size="xl" />
                <div className={styles.teamInfo}>
                  <h3 className={styles.cardTitle}>{member.name}</h3>
                  <p className={styles.cardLead}>{member.role}</p>
                  <p className={styles.cardMeta}>{member.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.work} id="work">
        <div className={styles.inner}>
          <SectionIntro
            eyebrow={copy.work.eyebrow}
            title={copy.work.title}
            description={copy.work.description}
          />
          <div className={styles.cardGrid}>
            {copy.work.projects.map((project) => (
              <article key={project.title} className={styles.projectCard}>
                <div
                  className={styles.projectThumb}
                  style={{ background: accentColors[project.accent] ?? accentColors.blue }}
                  aria-hidden
                />
                <div className={styles.projectBody}>
                  <Tag label={project.category} variant="default" />
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.actions}>
            <Button variant="outline" size="md">
              {copy.work.cta}
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.ctaBand}>
        <div className={styles.inner}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <span className={styles.ctaEyebrow}>Start a project</span>
              <h2 className={styles.ctaTitle}>{copy.cta.title}</h2>
              <p className={styles.ctaDescription}>{copy.cta.description}</p>
            </div>
            <div className={styles.ctaActions}>
              <Button variant="accent" size="md">
                {copy.cta.button}
              </Button>
              <Button variant="outline" size="md" className={styles.ctaOutlineBtn}>
                {copy.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.inner}>
          <div className={styles.footerTop}>
            <img src={logoInverse} alt="Kids" className={styles.footerLogo} />
            <div className={styles.footerLinks}>
              {copy.nav.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className={styles.footerBar}>
            <span>{copy.footerCopyright}</span>
            <a href={`mailto:${copy.footerEmail}`}>{copy.footerEmail}</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
