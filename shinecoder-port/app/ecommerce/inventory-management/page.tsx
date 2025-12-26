'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function InventoryManagementPage() {
  const product = dropdownData.ecommerce.items.find(item => item.title === 'Inventory Management')

  return (
    <ProductPageTemplate
      title={product?.title || 'Inventory Management'}
      subtitle="Smart Inventory"
      description={product?.description || 'Smart inventory tracking and order fulfillment.'}
      icon={product?.icon}
      heroBgColor="from-blue-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
