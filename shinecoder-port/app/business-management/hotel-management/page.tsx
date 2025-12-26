'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function HotelManagementPage() {
  const product = dropdownData.business.items.find(item => item.title === 'Dude Hotel')

  return (
    <ProductPageTemplate
      title={product?.title || 'Dude Hotel'}
      subtitle="Hotel Management System"
      description={product?.description || 'Comprehensive hotel management system'}
      icon={product?.icon}
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
