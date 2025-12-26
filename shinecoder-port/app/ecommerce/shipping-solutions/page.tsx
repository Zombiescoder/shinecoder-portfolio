'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function ShippingSolutionsPage() {
  const product = dropdownData.ecommerce.items.find(item => item.title === 'Shipping Solutions')

  return (
    <ProductPageTemplate
      title={product?.title || 'Shipping Solutions'}
      subtitle="Delivery Management"
      description={product?.description || 'Integrated shipping and delivery management.'}
      icon={product?.icon}
      heroBgColor="from-green-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
