import { useEffect } from 'react'
import { PresentationTemplate } from '@/templates/kids-creative-agency'
import { useBrand } from '@/hooks/useBrand'

export function PresentationPage() {
  const { switchBrand } = useBrand()

  useEffect(() => {
    switchBrand('kids-creative-agency')
  }, [switchBrand])

  return <PresentationTemplate />
}
