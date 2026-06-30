export const kidsCreativeAgencyMeta = {
  id: 'kids-creative-agency',
  name: 'Kids Creative Agency',
  description: 'Berlin design studio — bold design, versatile teams.',
  logo: '/brands/kids-creative-agency/assets/logo.svg',
  logoInverse: '/brands/kids-creative-agency/assets/logo-white.svg',
  tagline: 'Bold design, versatile teams.',
  website: {
    nav: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Team', href: '#team' },
      { label: 'Work', href: '#work' },
    ],
    heroTitle: 'We build brands that last.',
    heroDescription:
      'From positioning to the Instagram post, we give your brand a distinctive face and a clear voice.',
    ctaPrimary: 'Start a project',
    ctaSecondary: 'View projects',
    services: [
      {
        number: '01',
        title: 'Branding & Corporate Design',
        subtitle: 'A brand that feels like you. And connects with others.',
        description:
          'We find out what makes you different and turn it into a clear identity. Strategy, positioning, naming, logo, design system and everything that comes with it.',
      },
      {
        number: '02',
        title: 'Websites & Apps',
        subtitle: 'Digital experiences that simply work.',
        description:
          'We design websites and digital products that look good, are easy to use and make your brand tangible.',
      },
      {
        number: '03',
        title: 'Content & Marketing',
        subtitle: 'The right stories for the right people.',
        description:
          'We make your brand felt through stories people want to see, feel and share. For social media, launches, platforms and everything in between.',
      },
    ],
    about: {
      eyebrow: 'About',
      lead:
        'We are a small, experienced team working across Berlin, Zurich and Melbourne. International senior designers, strategists and creative entrepreneurs work directly on every project.',
      body: 'Depending on the brief, we bring in specialists from our global network, from code to calligraphy. That means personal collaboration and exactly the expertise each project needs.',
      standForTitle: 'What we stand for.',
      standForIntro:
        'We work with ambition, curiosity and no unnecessary agency fluff. We work closely with you, think beyond the obvious and create things that do more than just look good. They work.',
    },
    values: [
      {
        title: 'More than consultants',
        description:
          'We do not only build brands for others. Many of us also build projects of our own. It keeps us close to the realities of decisions, growth and implementation.',
      },
      {
        title: 'Collaboration with ownership',
        description:
          'We do not work behind closed doors. We bring the right people to the table early, from internal teams to key stakeholders. The result is not only stronger, but also something your team understands, supports and can carry forward.',
      },
      {
        title: 'International perspectives',
        description:
          'Our team works across Berlin, Zurich and Melbourne. Different markets, cultures and points of view help us think about brands not just locally, but in a wider context.',
      },
      {
        title: 'Small core, big network',
        description:
          'For specialist needs, we bring in exactly the right people, from code and motion to photography, illustration and calligraphy. This keeps the core team personal and close to the work, while giving every project the expertise it needs.',
      },
    ],
    team: {
      eyebrow: 'Team',
      title: 'Our core team',
      description: 'The people who build your brand with you.',
      members: [
        { name: 'Placeholder Name', role: 'Creative Director', initials: 'PN', location: 'Berlin' },
        { name: 'Placeholder Name', role: 'Brand Strategist', initials: 'PN', location: 'Zurich' },
        { name: 'Placeholder Name', role: 'Design Lead', initials: 'PN', location: 'Melbourne' },
        { name: 'Placeholder Name', role: 'Digital Director', initials: 'PN', location: 'Berlin' },
      ],
    },
    work: {
      eyebrow: 'Work',
      title: 'Our work in practice.',
      description:
        'A selection of brands, websites and campaigns we have helped shape.',
      cta: 'View projects',
      projects: [
        { title: 'Brand identity system', category: 'Branding', accent: 'blue' },
        { title: 'E-commerce platform', category: 'Websites & Apps', accent: 'orange' },
        { title: 'Launch campaign', category: 'Content & Marketing', accent: 'pink' },
      ],
    },
    cta: {
      title: 'Ready for the next step?',
      description: "Let's talk about your brand.",
      button: 'Start a project',
    },
    footerEmail: 'hello@thekids.eu',
    footerCopyright: '© 2026 Kids — Berlin · Zurich · Melbourne',
  },
} as const

export interface BrandWebsiteCopy {
  nav: { label: string; href: string }[]
  heroTitle: string
  heroDescription: string
  ctaPrimary: string
  ctaSecondary: string
  services: {
    number: string
    title: string
    subtitle: string
    description: string
  }[]
  about: {
    eyebrow: string
    lead: string
    body: string
    standForTitle: string
    standForIntro: string
  }
  values: { title: string; description: string }[]
  team: { eyebrow: string; title: string; description: string; members: { name: string; role: string; initials: string; location: string }[] }
  work: {
    eyebrow: string
    title: string
    description: string
    cta: string
    projects: { title: string; category: string; accent: string }[]
  }
  cta: { title: string; description: string; button: string }
  footerEmail: string
  footerCopyright: string
}

export interface BrandMeta {
  id: string
  name: string
  description: string
  logo?: string
  logoInverse?: string
  tagline?: string
  website?: BrandWebsiteCopy
}

const brandMetaMap: Record<string, BrandMeta> = {
  'kids-creative-agency': kidsCreativeAgencyMeta as unknown as BrandMeta,
}

export function getBrandMeta(brandId: string): BrandMeta | undefined {
  return brandMetaMap[brandId]
}
