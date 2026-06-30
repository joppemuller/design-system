import { Link, useLocation } from 'react-router-dom'
import { getBrandAssets } from '@/config/brandAssets'
import { useBrand } from '@/hooks/useBrand'
import { cn } from '@/utils/cn'
import styles from './BrandAssetNav.module.css'

export function BrandAssetNav() {
  const { activeBrand } = useBrand()
  const location = useLocation()
  const assets = getBrandAssets(activeBrand.id)

  if (assets.length === 0) return null

  return (
    <nav className={styles.nav} aria-label="Brand assets">
      <Link to="/#brand-assets" className={styles.overviewLink}>
        All assets
      </Link>
      {assets.map((asset) =>
        asset.status === 'available' && asset.route ? (
          <Link
            key={asset.id}
            to={asset.route}
            className={cn(styles.link, location.pathname === asset.route && styles.active)}
          >
            {asset.label}
          </Link>
        ) : (
          <span key={asset.id} className={cn(styles.link, styles.muted)}>
            {asset.label}
          </span>
        ),
      )}
    </nav>
  )
}
