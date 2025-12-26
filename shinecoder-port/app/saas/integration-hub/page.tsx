'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function IntegrationHubPage() {
  const product = dropdownData.saas.items.find(item => item.title === 'Integration Hub')

  return (
    <ProductPageTemplate
      title={product?.title || 'Integration Hub'}
      subtitle="Connect Your Tools"
      description={product?.description || 'Connect all your tools and services seamlessly.'}
      icon={product?.icon}
      heroBgColor="from-purple-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
