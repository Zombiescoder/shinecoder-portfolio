'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function DudeCRMPage() {
  const product = dropdownData.business.items.find(item => item.title === 'Dude CRM')

  return (
    <ProductPageTemplate
      title={product?.title || 'Dude CRM'}
      subtitle="Customer Relationship Management"
      description={product?.description || 'Complete customer relationship management solution'}
      icon={product?.icon}
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
