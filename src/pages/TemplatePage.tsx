import { useEffect } from 'react'
import { WebsiteTemplate } from '@/templates/kids-creative-agency'
import { useBrand } from '@/hooks/useBrand'

export function TemplatePage() {
  const { switchBrand } = useBrand()

  useEffect(() => {
    switchBrand('kids-creative-agency')
  }, [switchBrand])

  return <WebsiteTemplate />
}
