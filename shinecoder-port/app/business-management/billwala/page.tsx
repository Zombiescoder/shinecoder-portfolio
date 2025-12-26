'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function BillwalaPage() {
  const product = dropdownData.business.items.find(item => item.title === 'Billwala')

  return (
    <ProductPageTemplate
      title={product?.title || 'Billwala'}
      subtitle="Invoice & Billing"
      description={product?.description || 'Invoice and billing management system'}
      icon={product?.icon}
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
