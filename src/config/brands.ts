export interface Brand {
  id: string
  name: string
  description: string
}

export const brands: Brand[] = [
  { id: 'default', name: 'Default', description: 'Clean neutral starter' },
  { id: 'aurora', name: 'Aurora', description: 'Editorial rose & stone' },
  { id: 'kids-creative-agency', name: 'Kids Creative Agency', description: 'Berlin design studio' },
]

export const DEFAULT_BRAND_ID = 'default'
export const BRAND_STORAGE_KEY = 'ds-active-brand'
