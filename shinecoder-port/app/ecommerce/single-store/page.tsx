'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function SingleStorePage() {
  const product = dropdownData.ecommerce.items.find(item => item.title === 'Single Store')

  return (
    <ProductPageTemplate
      title={product?.title || 'Single Store'}
      subtitle="E-commerce Solution"
      description={product?.description || 'Complete e-commerce solution for single businesses.'}
      icon={product?.icon}
      heroBgColor="from-blue-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
