'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function SmartDhabaPage() {
  const product = dropdownData.business.items.find(item => item.title === 'Smart Dhaba')

  return (
    <ProductPageTemplate
      title={product?.title || 'Smart Dhaba'}
      subtitle="Restaurant Management"
      description={product?.description || 'Restaurant management and ordering system'}
      icon={product?.icon}
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
