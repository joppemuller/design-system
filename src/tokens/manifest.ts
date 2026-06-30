export type TokenCategory =
  | 'color'
  | 'spacing'
  | 'radius'
  | 'shadow'
  | 'typography'
  | 'motion'
  | 'surface'
  | 'z-index'

export interface TokenEntry {
  name: string
  category: TokenCategory
  description: string
  cssVar: string
}

export const tokenManifest: TokenEntry[] = [
  // Brand colors
  { name: 'Brand Primary', category: 'color', description: 'Primary brand color for CTAs and emphasis', cssVar: '--color-brand-primary' },
  { name: 'Brand Primary Hover', category: 'color', description: 'Hover state for primary brand color', cssVar: '--color-brand-primary-hover' },
  { name: 'Brand Secondary', category: 'color', description: 'Secondary brand accent', cssVar: '--color-brand-secondary' },
  { name: 'Brand Accent', category: 'color', description: 'Highlight accent color', cssVar: '--color-brand-accent' },

  // Neutral colors
  { name: 'Neutral 50', category: 'color', description: 'Lightest neutral surface', cssVar: '--color-neutral-50' },
  { name: 'Neutral 100', category: 'color', description: 'Subtle background', cssVar: '--color-neutral-100' },
  { name: 'Neutral 200', category: 'color', description: 'Borders and dividers', cssVar: '--color-neutral-200' },
  { name: 'Neutral 300', category: 'color', description: 'Strong borders', cssVar: '--color-neutral-300' },
  { name: 'Neutral 400', category: 'color', description: 'Placeholder text', cssVar: '--color-neutral-400' },
  { name: 'Neutral 500', category: 'color', description: 'Muted text', cssVar: '--color-neutral-500' },
  { name: 'Neutral 600', category: 'color', description: 'Secondary text', cssVar: '--color-neutral-600' },
  { name: 'Neutral 700', category: 'color', description: 'Body text emphasis', cssVar: '--color-neutral-700' },
  { name: 'Neutral 800', category: 'color', description: 'Dark surfaces', cssVar: '--color-neutral-800' },
  { name: 'Neutral 900', category: 'color', description: 'Primary text', cssVar: '--color-neutral-900' },
  { name: 'Neutral 950', category: 'color', description: 'Darkest neutral', cssVar: '--color-neutral-950' },

  // Semantic colors
  { name: 'Info', category: 'color', description: 'Informational feedback', cssVar: '--color-semantic-info' },
  { name: 'Success', category: 'color', description: 'Success feedback', cssVar: '--color-semantic-success' },
  { name: 'Warning', category: 'color', description: 'Warning feedback', cssVar: '--color-semantic-warning' },
  { name: 'Error', category: 'color', description: 'Error feedback', cssVar: '--color-semantic-error' },

  // Surfaces
  { name: 'Surface Default', category: 'surface', description: 'Default page background', cssVar: '--surface-default' },
  { name: 'Surface Elevated', category: 'surface', description: 'Cards and elevated panels', cssVar: '--surface-elevated' },
  { name: 'Surface Muted', category: 'surface', description: 'Subtle background sections', cssVar: '--surface-muted' },
  { name: 'Surface Inverse', category: 'surface', description: 'Dark/inverse surfaces', cssVar: '--surface-inverse' },
  { name: 'Border Default', category: 'surface', description: 'Default border color', cssVar: '--border-default' },
  { name: 'Text Primary', category: 'surface', description: 'Primary text color', cssVar: '--text-primary' },
  { name: 'Text Secondary', category: 'surface', description: 'Secondary text color', cssVar: '--text-secondary' },
  { name: 'Text Muted', category: 'surface', description: 'Muted/helper text', cssVar: '--text-muted' },

  // Typography
  { name: 'Font Display', category: 'typography', description: 'Display/heading font family', cssVar: '--font-display' },
  { name: 'Font Body', category: 'typography', description: 'Body text font family', cssVar: '--font-body' },
  { name: 'Font Mono', category: 'typography', description: 'Monospace font family', cssVar: '--font-mono' },
  { name: 'Text Size Eyebrow', category: 'typography', description: 'Eyebrow/label size', cssVar: '--text-size-eyebrow' },
  { name: 'Text Size Body', category: 'typography', description: 'Body text size', cssVar: '--text-size-body' },
  { name: 'Text Size H1', category: 'typography', description: 'Heading 1 size', cssVar: '--text-size-h1' },
  { name: 'Text Size Display XL', category: 'typography', description: 'Largest display size', cssVar: '--text-size-display-xl' },

  // Spacing
  { name: 'Space 1', category: 'spacing', description: '4px', cssVar: '--space-1' },
  { name: 'Space 2', category: 'spacing', description: '8px', cssVar: '--space-2' },
  { name: 'Space 4', category: 'spacing', description: '16px', cssVar: '--space-4' },
  { name: 'Space 6', category: 'spacing', description: '24px', cssVar: '--space-6' },
  { name: 'Space 8', category: 'spacing', description: '32px', cssVar: '--space-8' },
  { name: 'Space 12', category: 'spacing', description: '48px', cssVar: '--space-12' },
  { name: 'Space 16', category: 'spacing', description: '64px', cssVar: '--space-16' },

  // Radius
  { name: 'Radius SM', category: 'radius', description: 'Small border radius', cssVar: '--radius-sm' },
  { name: 'Radius MD', category: 'radius', description: 'Medium border radius', cssVar: '--radius-md' },
  { name: 'Radius LG', category: 'radius', description: 'Large border radius', cssVar: '--radius-lg' },
  { name: 'Radius Full', category: 'radius', description: 'Pill/circle radius', cssVar: '--radius-full' },

  // Shadows
  { name: 'Shadow SM', category: 'shadow', description: 'Subtle elevation', cssVar: '--shadow-sm' },
  { name: 'Shadow MD', category: 'shadow', description: 'Medium elevation', cssVar: '--shadow-md' },
  { name: 'Shadow LG', category: 'shadow', description: 'High elevation', cssVar: '--shadow-lg' },

  // Motion
  { name: 'Duration Fast', category: 'motion', description: 'Fast transitions (150ms)', cssVar: '--duration-fast' },
  { name: 'Duration Normal', category: 'motion', description: 'Normal transitions (250ms)', cssVar: '--duration-normal' },
  { name: 'Ease Default', category: 'motion', description: 'Default easing curve', cssVar: '--ease-default' },

  // Z-index
  { name: 'Z Dropdown', category: 'z-index', description: 'Dropdown layer', cssVar: '--z-dropdown' },
  { name: 'Z Modal', category: 'z-index', description: 'Modal layer', cssVar: '--z-modal' },
  { name: 'Z Toast', category: 'z-index', description: 'Toast notification layer', cssVar: '--z-toast' },
]

export function getComputedTokenValue(cssVar: string): string {
  if (typeof window === 'undefined') return ''
  return getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim()
}
