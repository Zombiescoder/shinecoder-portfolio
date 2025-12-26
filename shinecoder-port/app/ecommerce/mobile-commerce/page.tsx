'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function MobileCommercePage() {
  const product = dropdownData.ecommerce.items.find(item => item.title === 'Mobile Commerce')

  return (
    <ProductPageTemplate
      title={product?.title || 'Mobile Commerce'}
      subtitle="Mobile Shopping"
      description={product?.description || 'Mobile-first shopping experience for customers.'}
      icon={product?.icon}
      heroBgColor="from-green-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
