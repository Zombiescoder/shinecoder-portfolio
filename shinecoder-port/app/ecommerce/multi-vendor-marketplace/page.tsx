'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function MultiVendorMarketplacePage() {
  const product = dropdownData.ecommerce.items.find(item => item.title === 'Multi-Vendor Marketplace')

  return (
    <ProductPageTemplate
      title={product?.title || 'Multi-Vendor Marketplace'}
      subtitle="Marketplace Platform"
      description={product?.description || 'Build your own Amazon-like marketplace platform.'}
      icon={product?.icon}
      heroBgColor="from-green-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
