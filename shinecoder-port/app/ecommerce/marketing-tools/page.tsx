'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function MarketingToolsPage() {
  const product = dropdownData.ecommerce.items.find(item => item.title === 'Marketing Tools')

  return (
    <ProductPageTemplate
      title={product?.title || 'Marketing Tools'}
      subtitle="Customer Engagement"
      description={product?.description || 'Advanced marketing and customer engagement tools.'}
      icon={product?.icon}
      heroBgColor="from-blue-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
