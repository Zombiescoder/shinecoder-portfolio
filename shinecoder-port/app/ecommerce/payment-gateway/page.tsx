'use client'

import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'

export default function PaymentGatewayPage() {
  const product = dropdownData.ecommerce.items.find(item => item.title === 'Payment Gateway')

  return (
    <ProductPageTemplate
      title={product?.title || 'Payment Gateway'}
      subtitle="Secure Payments"
      description={product?.description || 'Secure payment processing and financial management.'}
      icon={product?.icon}
      heroBgColor="from-blue-50 to-white"
    >
      {/* Add custom content sections here */}
    </ProductPageTemplate>
  )
}
