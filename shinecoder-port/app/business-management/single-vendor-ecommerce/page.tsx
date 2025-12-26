'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function KaroDealPage() {
  const product = dropdownData.business.items.find(item => item.title === 'Karo Deal')

  return (
    <ProductPageTemplate
      title={product?.title || 'Karo Deal'}
      subtitle="E-commerce Platform"
      description={product?.description || 'Single vendor e-commerce platform'}
      icon={product?.icon}
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
