'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function AnalyticsDashboardPage() {
  const product = dropdownData.saas.items.find(item => item.title === 'Analytics Dashboard')

  return (
    <ProductPageTemplate
      title={product?.title || 'Analytics Dashboard'}
      subtitle="Business Analytics"
      description={product?.description || 'Real-time business analytics and reporting platform.'}
      icon={product?.icon}
      heroBgColor="from-blue-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
