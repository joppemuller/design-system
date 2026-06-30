export interface SectionConfig {
  id: string
  label: string
  componentId?: string
}

export const overviewSections: SectionConfig[] = [
  { id: 'brand-identity', label: 'Brand Identity', componentId: 'color-swatch' },
  { id: 'typography', label: 'Typography', componentId: 'typography' },
  { id: 'buttons', label: 'Buttons', componentId: 'button' },
  { id: 'form-inputs', label: 'Form Inputs', componentId: 'input' },
  { id: 'navigation', label: 'Navigation', componentId: 'navbar' },
  { id: 'cards', label: 'Cards', componentId: 'card' },
  { id: 'modal', label: 'Modal', componentId: 'modal' },
  { id: 'badges-tags', label: 'Badges & Tags', componentId: 'badge' },
  { id: 'alerts-toast', label: 'Alerts & Toast', componentId: 'alert' },
  { id: 'avatars-logo', label: 'Avatars & Logo', componentId: 'avatar' },
  { id: 'layout', label: 'Layout Patterns', componentId: 'hero' },
  { id: 'extras', label: 'Additional Components', componentId: 'tooltip' },
  { id: 'brand-assets', label: 'Brand Assets' },
  { id: 'token-reference', label: 'Token Reference' },
]

export interface ComponentMeta {
  id: string
  name: string
  description: string
  tokens: string[]
}

export const componentRegistry: ComponentMeta[] = [
  { id: 'button', name: 'Button', description: 'Primary actions across 4 variants and 3 sizes.', tokens: ['--color-brand-primary', '--radius-md', '--space-2', '--space-4'] },
  { id: 'typography', name: 'Typography', description: 'Full type scale from eyebrow to display.', tokens: ['--font-display', '--font-body', '--text-size-body'] },
  { id: 'input', name: 'Input', description: 'Text inputs with default, error, and disabled states.', tokens: ['--border-default', '--color-semantic-error', '--radius-md'] },
  { id: 'select', name: 'Select', description: 'Dropdown select control.', tokens: ['--border-default', '--surface-elevated'] },
  { id: 'checkbox', name: 'Checkbox', description: 'Checkbox input with label.', tokens: ['--color-brand-primary', '--border-default'] },
  { id: 'radio', name: 'Radio', description: 'Radio button group.', tokens: ['--color-brand-primary', '--border-default'] },
  { id: 'toggle', name: 'Toggle', description: 'On/off switch control.', tokens: ['--color-brand-primary', '--color-neutral-300'] },
  { id: 'navbar', name: 'Navbar', description: 'Top navigation with active state.', tokens: ['--surface-elevated', '--text-primary', '--color-brand-primary'] },
  { id: 'tabs', name: 'Tabs', description: 'Tab navigation with active indicator.', tokens: ['--color-brand-primary', '--border-default'] },
  { id: 'breadcrumbs', name: 'Breadcrumbs', description: 'Hierarchical navigation trail.', tokens: ['--text-muted', '--text-link'] },
  { id: 'pagination', name: 'Pagination', description: 'Page navigation controls.', tokens: ['--border-default', '--color-brand-primary'] },
  { id: 'card', name: 'Card', description: 'Content containers in multiple layouts.', tokens: ['--surface-elevated', '--shadow-md', '--radius-lg'] },
  { id: 'modal', name: 'Modal', description: 'Dialog overlay pattern.', tokens: ['--z-modal', '--shadow-xl', '--radius-lg'] },
  { id: 'badge', name: 'Badge', description: 'Status labels with semantic variants.', tokens: ['--color-semantic-info', '--radius-full'] },
  { id: 'tag', name: 'Tag', description: 'Removable tag chips.', tokens: ['--surface-muted', '--radius-full'] },
  { id: 'alert', name: 'Alert', description: 'Inline feedback messages.', tokens: ['--color-semantic-info-bg', '--color-semantic-info'] },
  { id: 'toast', name: 'Toast', description: 'Transient notification.', tokens: ['--z-toast', '--shadow-lg'] },
  { id: 'avatar', name: 'Avatar', description: 'User representation in 4 sizes.', tokens: ['--color-brand-primary', '--radius-full'] },
  { id: 'logo', name: 'Logo', description: 'Brand logo lockup.', tokens: ['--font-display', '--color-brand-primary'] },
  { id: 'hero', name: 'Hero', description: 'Page hero section pattern.', tokens: ['--font-display', '--space-16'] },
  { id: 'tooltip', name: 'Tooltip', description: 'Contextual hover hint.', tokens: ['--surface-inverse', '--text-inverse'] },
  { id: 'dropdown', name: 'Dropdown', description: 'Menu dropdown pattern.', tokens: ['--z-dropdown', '--shadow-lg'] },
  { id: 'accordion', name: 'Accordion', description: 'Expandable content sections.', tokens: ['--border-default', '--surface-elevated'] },
  { id: 'table', name: 'Table', description: 'Data table with striped rows.', tokens: ['--border-default', '--surface-muted'] },
  { id: 'skeleton', name: 'Skeleton', description: 'Loading placeholder.', tokens: ['--color-neutral-200'] },
  { id: 'progress', name: 'Progress', description: 'Progress indicator bar.', tokens: ['--color-brand-primary', '--color-neutral-200'] },
  { id: 'empty-state', name: 'Empty State', description: 'Placeholder for empty views.', tokens: ['--text-muted', '--space-8'] },
  { id: 'icon-button', name: 'Icon Button', description: 'Icon-only action button.', tokens: ['--radius-md', '--color-brand-primary'] },
  { id: 'stat-block', name: 'Stat Block', description: 'Large figure with label for social proof.', tokens: ['--font-body', '--text-primary', '--border-strong'] },
  { id: 'color-swatch', name: 'Color Swatch', description: 'Brand color palette display.', tokens: ['--color-brand-primary', '--color-neutral-500'] },
]
