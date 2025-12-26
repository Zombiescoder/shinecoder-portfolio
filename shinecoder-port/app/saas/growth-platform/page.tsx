'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function GrowthPlatformPage() {
  const product = dropdownData.saas.items.find(item => item.title === 'Growth Platform')

  return (
    <ProductPageTemplate
      title={product?.title || 'Growth Platform'}
      subtitle="Scalable Solutions"
      description={product?.description || 'Scalable solutions for growing businesses.'}
      icon={product?.icon}
      heroBgColor="from-blue-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
