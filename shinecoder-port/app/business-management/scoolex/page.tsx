'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function ScoolexPage() {
  const product = dropdownData.business.items.find(item => item.title === 'Scoolex')

  return (
    <ProductPageTemplate
      title={product?.title || 'Scoolex'}
      subtitle="School Management"
      description={product?.description || 'School management and education platform'}
      icon={product?.icon}
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
