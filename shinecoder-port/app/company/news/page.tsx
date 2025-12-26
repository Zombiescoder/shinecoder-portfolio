'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function NewsPage() {
  const product = dropdownData.company.items.find(item => item.title === 'News')

  return (
    <ProductPageTemplate
      title={product?.title || 'News'}
      subtitle="Company Updates"
      description={product?.description || 'Company updates, product announcements, and industry trends.'}
      icon={product?.icon}
      heroBgColor="from-gray-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
