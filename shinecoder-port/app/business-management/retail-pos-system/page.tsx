'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function RetailPOSPage() {
  const product = dropdownData.business.items.find(item => item.title === 'Retailo POS')

  return (
    <ProductPageTemplate
      title={product?.title || 'Retailo POS'}
      subtitle="Point of Sale System"
      description={product?.description || 'Advanced retail point of sale system'}
      icon={product?.icon}
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
