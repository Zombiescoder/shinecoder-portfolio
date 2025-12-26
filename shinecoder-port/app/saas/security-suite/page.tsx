'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function SecuritySuitePage() {
  const product = dropdownData.saas.items.find(item => item.title === 'Security Suite')

  return (
    <ProductPageTemplate
      title={product?.title || 'Security Suite'}
      subtitle="Enterprise Security"
      description={product?.description || 'Enterprise-grade security and compliance tools.'}
      icon={product?.icon}
      heroBgColor="from-purple-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
