import { useCallback, useEffect, useState } from 'react'
import { brands, BRAND_STORAGE_KEY, DEFAULT_BRAND_ID } from '@/config/brands'

const tokenModules = import.meta.glob<string>('../../brands/*/tokens.css', {
  query: '?url',
  import: 'default',
  eager: true,
})

const fontModules = import.meta.glob<string>('../../brands/*/fonts.css', {
  query: '?url',
  import: 'default',
  eager: true,
})

function getBrandUrl(modules: Record<string, string>, brandId: string, type: string): string | undefined {
  const key = Object.keys(modules).find((k) => k.includes(`/brands/${brandId}/${type}.css`))
  return key ? modules[key] : undefined
}

function ensureStylesheet(id: string, href: string) {
  let link = document.getElementById(id) as HTMLLinkElement | null
  if (!link) {
    link = document.createElement('link')
    link.id = id
    link.rel = 'stylesheet'
    document.head.appendChild(link)
  }
  if (link.href !== href) {
    link.href = href
  }
}

function applyBrand(brandId: string) {
  const tokensUrl = getBrandUrl(tokenModules, brandId, 'tokens')
  const fontsUrl = getBrandUrl(fontModules, brandId, 'fonts')
  if (fontsUrl) ensureStylesheet('brand-fonts', fontsUrl)
  if (tokensUrl) ensureStylesheet('brand-tokens', tokensUrl)
  document.documentElement.dataset.brand = brandId
}

export function useBrand() {
  const [brandId, setBrandId] = useState(() => {
    return localStorage.getItem(BRAND_STORAGE_KEY) ?? DEFAULT_BRAND_ID
  })

  useEffect(() => {
    applyBrand(brandId)
    localStorage.setItem(BRAND_STORAGE_KEY, brandId)
  }, [brandId])

  const switchBrand = useCallback((id: string) => {
    if (brands.some((b) => b.id === id)) {
      setBrandId(id)
    }
  }, [])

  const activeBrand = brands.find((b) => b.id === brandId) ?? brands[0]

  return { brandId, activeBrand, brands, switchBrand }
}
