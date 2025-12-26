'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function AnalyticsReportsPage() {
  const product = dropdownData.ecommerce.items.find(item => item.title === 'Analytics & Reports')

  return (
    <ProductPageTemplate
      title={product?.title || 'Analytics & Reports'}
      subtitle="Sales Analytics"
      description={product?.description || 'Comprehensive sales and customer analytics.'}
      icon={product?.icon}
      heroBgColor="from-green-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
