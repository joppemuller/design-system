import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Palette } from 'lucide-react'
import { useBrand } from '@/hooks/useBrand'
import {
  brandAssetsOverviewSection,
  componentOverviewSections,
  getBrandAssets,
} from '@/config/brandAssets'
import { cn } from '@/utils/cn'
import styles from './AppShell.module.css'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { activeBrand, brands, switchBrand } = useBrand()
  const location = useLocation()
  const isOverview = location.pathname === '/'
  const isTemplate = location.pathname.startsWith('/templates/')
  const activeBrandAssets = getBrandAssets(activeBrand.id)

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <Link to="/" className={styles.logo}>
          <Palette size={20} />
          <span>Design System</span>
        </Link>
        <div className={styles.headerActions}>
          <label className={styles.brandSwitcher}>
            <span className={styles.brandLabel}>Brand</span>
            <select
              value={activeBrand.id}
              onChange={(e) => switchBrand(e.target.value)}
              aria-label="Switch brand"
            >
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
          <Link to="/tokens" className={styles.tokensLink}>
            Tokens
          </Link>
        </div>
      </header>

      <div className={styles.body}>
        {!isTemplate && (
        <aside className={cn(styles.sidebar, sidebarOpen && styles.sidebarOpen)}>
          <nav className={styles.nav}>
            <Link to="/" className={styles.navLink} onClick={() => setSidebarOpen(false)}>
              Overview
            </Link>
            {isOverview ? (
              <>
                <div className={styles.sectionNav}>
                  <span className={styles.navGroup}>Components</span>
                  {componentOverviewSections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className={styles.navLink}
                      onClick={() => setSidebarOpen(false)}
                    >
                      {s.label}
                    </a>
                  ))}
                </div>

                <div className={styles.sectionNav}>
                  <span className={styles.navGroup}>Brand Assets</span>
                  <a
                    href={`#${brandAssetsOverviewSection.id}`}
                    className={styles.navLink}
                    onClick={() => setSidebarOpen(false)}
                  >
                    All assets
                  </a>
                  {activeBrandAssets.length === 0 ? (
                    <span className={styles.navEmpty}>No assets for this brand</span>
                  ) : (
                    activeBrandAssets.map((asset) =>
                      asset.status === 'available' && asset.route ? (
                        <Link
                          key={asset.id}
                          to={asset.route}
                          className={cn(
                            styles.navLink,
                            location.pathname === asset.route && styles.navLinkActive,
                          )}
                          onClick={() => setSidebarOpen(false)}
                        >
                          {asset.label}
                        </Link>
                      ) : (
                        <span key={asset.id} className={cn(styles.navLink, styles.navLinkMuted)}>
                          {asset.label}
                          <span className={styles.navBadge}>Soon</span>
                        </span>
                      ),
                    )
                  )}
                </div>
              </>
            ) : (
              <div className={styles.sectionNav}>
                <span className={styles.navGroup}>Components</span>
                <Link to="/components" className={styles.navLink} onClick={() => setSidebarOpen(false)}>
                  All components →
                </Link>
              </div>
            )}
          </nav>
        </aside>
        )}

        <main className={cn(styles.main, isTemplate && styles.mainFull)}>{children}</main>
      </div>

      {sidebarOpen && (
        <button
          type="button"
          className={styles.overlay}
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}
    </div>
  )
}
