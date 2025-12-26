'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function CloudCRMPage() {
  const product = dropdownData.saas.items.find(item => item.title === 'Cloud CRM')

  return (
    <ProductPageTemplate
      title={product?.title || 'Cloud CRM'}
      subtitle="Cloud-Based CRM Solution"
      description={product?.description || 'Complete customer relationship management in the cloud.'}
      icon={product?.icon}
      heroBgColor="from-purple-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
