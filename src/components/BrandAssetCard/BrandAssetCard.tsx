import { Link } from 'react-router-dom'
import { Globe, Image, Layout, Presentation } from 'lucide-react'
import type { BrandAsset, BrandAssetType } from '@/config/brandAssets'
import { Badge } from '@/components/Badge'
import { cn } from '@/utils/cn'
import styles from './BrandAssetCard.module.css'

const typeIcons: Record<BrandAssetType, typeof Globe> = {
  website: Globe,
  presentation: Presentation,
  images: Image,
  social: Layout,
}

interface BrandAssetCardProps {
  asset: BrandAsset
}

export function BrandAssetCard({ asset }: BrandAssetCardProps) {
  const Icon = typeIcons[asset.type]
  const isAvailable = asset.status === 'available' && asset.route

  const content = (
    <>
      <div className={styles.iconWrap}>
        <Icon size={22} aria-hidden />
      </div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{asset.label}</h3>
          {asset.status === 'coming-soon' && (
            <Badge variant="neutral">Coming soon</Badge>
          )}
        </div>
        <p className={styles.description}>{asset.description}</p>
        {isAvailable && <span className={styles.cta}>Open template →</span>}
      </div>
    </>
  )

  if (isAvailable) {
    return (
      <Link to={asset.route!} className={styles.card}>
        {content}
      </Link>
    )
  }

  return <div className={cn(styles.card, styles.disabled)}>{content}</div>
}
