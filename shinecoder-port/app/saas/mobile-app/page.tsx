'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function MobileAppPage() {
  const product = dropdownData.saas.items.find(item => item.title === 'Mobile App')

  return (
    <ProductPageTemplate
      title={product?.title || 'Mobile App'}
      subtitle="Cross-Platform Mobile"
      description={product?.description || 'Cross-platform mobile applications for your business.'}
      icon={product?.icon}
      heroBgColor="from-blue-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
