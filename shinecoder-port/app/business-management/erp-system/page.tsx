'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function DawaFoxPage() {
  const product = dropdownData.business.items.find(item => item.title === 'Dawa Fox')

  return (
    <ProductPageTemplate
      title={product?.title || 'Dawa Fox'}
      subtitle="Pharmacy Management"
      description={product?.description || 'Pharmacy and medical management system'}
      icon={product?.icon}
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
