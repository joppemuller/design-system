export type BrandAssetType = 'website' | 'presentation' | 'images' | 'social'

export type BrandAssetStatus = 'available' | 'coming-soon'

export interface BrandAsset {
  id: string
  brandId: string
  type: BrandAssetType
  label: string
  description: string
  route?: string
  status: BrandAssetStatus
}

export const brandAssets: BrandAsset[] = [
  {
    id: 'kids-website',
    brandId: 'kids-creative-agency',
    type: 'website',
    label: 'Website',
    description: 'Marketing landing page — services, about, values, team, and project CTA.',
    route: '/templates/kids-creative-agency',
    status: 'available',
  },
  {
    id: 'kids-presentation',
    brandId: 'kids-creative-agency',
    type: 'presentation',
    label: 'Presentation',
    description: 'Pitch deck slides at 1920×1080 built from brand tokens.',
    route: '/templates/kids-creative-agency/presentation',
    status: 'available',
  },
  {
    id: 'kids-images',
    brandId: 'kids-creative-agency',
    type: 'images',
    label: 'Images',
    description: 'Social templates and fixed-aspect image assets.',
    status: 'coming-soon',
  },
]

export function getBrandAssets(brandId: string): BrandAsset[] {
  return brandAssets.filter((asset) => asset.brandId === brandId)
}

export const componentOverviewSections = [
  { id: 'brand-identity', label: 'Brand Identity' },
  { id: 'typography', label: 'Typography' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'form-inputs', label: 'Form Inputs' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'cards', label: 'Cards' },
  { id: 'modal', label: 'Modal' },
  { id: 'badges-tags', label: 'Badges & Tags' },
  { id: 'alerts-toast', label: 'Alerts & Toast' },
  { id: 'avatars-logo', label: 'Avatars & Logo' },
  { id: 'layout', label: 'Layout Patterns' },
  { id: 'extras', label: 'Additional Components' },
  { id: 'token-reference', label: 'Token Reference' },
] as const

export const brandAssetsOverviewSection = {
  id: 'brand-assets',
  label: 'Brand Assets',
} as const
