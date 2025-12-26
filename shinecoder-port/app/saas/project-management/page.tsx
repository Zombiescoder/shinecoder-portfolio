'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function ProjectManagementPage() {
  const product = dropdownData.saas.items.find(item => item.title === 'Project Management')

  return (
    <ProductPageTemplate
      title={product?.title || 'Project Management'}
      subtitle="Team Collaboration"
      description={product?.description || 'Complete project tracking and team collaboration.'}
      icon={product?.icon}
      heroBgColor="from-blue-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
