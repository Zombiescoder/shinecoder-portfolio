'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  LayoutDashboard,
  Globe,
  User,
  Settings,
  ArrowRight,
} from 'lucide-react'

// Import product icons
import DudecrmIcon from '@/assets/home/Ourproduct/Dudecrm.svg'
import DudeHotelIcon from '@/assets/home/Ourproduct/Dude Hotel.svg'
import KaroDealIcon from '@/assets/home/Ourproduct/karodeal.svg'
import ScoolexIcon from '@/assets/home/Ourproduct/scoolex.svg'
import DawaFoxIcon from '@/assets/home/Ourproduct/dawafox.svg'
import SmartDhabaIcon from '@/assets/home/Ourproduct/smartdhaba.svg'
import BillwalaIcon from '@/assets/home/Ourproduct/Billwala.svg'
import UdanhrIcon from '@/assets/home/Ourproduct/udanhr.svg'

// Import product illustrations
import DudecrmIllustration from '@/assets/Business/Illustration/Dudecrm.png'
import DudeHotelIllustration from '@/assets/Business/Illustration/Dudehotel.png'
import KaroDealIllustration from '@/assets/Business/Illustration/Karodeal.png'
import ScoolexIllustration from '@/assets/Business/Illustration/Scoolex.png'
import DawaFoxIllustration from '@/assets/Business/Illustration/Dawafox.png'
import SmartDhabaIllustration from '@/assets/Business/Illustration/Smartdhaba.png'
import BillwalaIllustration from '@/assets/Business/Illustration/Billwala.png'
import UdanhrIllustration from '@/assets/Business/Illustration/Udanhr.png'

// Helper function to get SVG source
const getSvgSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

// Helper function to get image source
const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

// Define routes - update these with your actual routes
const TEMPLATE_ROUTES: Record<string, string> = {
  'dude-crm': '/products/dude-crm',
  'smart-hotel': '/products/smart-hotel',
  'single-vendor-ecommerce': '/products/karodeal',
  'schoolex': '/products/scoolex',
  'erp-system': '/products/dawafox',
  'smart-dhaba': '/products/smart-dhaba',
  'billwala': '/products/billwala',
}

export function ProductModules() {
  const productModules = [
    {
      id: 'dudecrm',
      name: 'dudecrm',
      logo: DudecrmIcon,
      illustration: DudecrmIllustration,
      description:
        'Manage multiple businesses and unlimited vendors with a complete CRM solution. Track leads, customers, interactions and tasks across all branches.',
      buttonColor: 'bg-pink-500 hover:bg-pink-600',
      logoBgColor: 'bg-blue-500',
      url: TEMPLATE_ROUTES['dude-crm'],
    },
    {
      id: 'dude-hotel',
      name: 'Dude Hotel',
      logo: DudeHotelIcon,
      illustration: DudeHotelIllustration,
      description:
        'Operate multiple hotel properties with unified vendor management and clean room operations. Manage bookings, guests, billing and housekeeping easily.',
      buttonColor: 'bg-amber-700 hover:bg-amber-800',
      logoBgColor: 'bg-amber-700',
      url: TEMPLATE_ROUTES['smart-hotel'],
    },
    {
      id: 'karodeal',
      name: 'KaroDeal',
      logo: KaroDealIcon,
      illustration: KaroDealIllustration,
      description:
        'Handle multi-business operations, vendor management and deal pipelines from one dashboard. Perfect for agencies, brokers and businesses handling multiple clients.',
      buttonColor: 'bg-blue-500 hover:bg-blue-600',
      logoBgColor: 'bg-blue-500',
      url: TEMPLATE_ROUTES['single-vendor-ecommerce'],
    },
    {
      id: 'scoolex',
      name: 'Scoolex',
      logo: ScoolexIcon,
      illustration: ScoolexIllustration,
      description:
        'Manage schools or institutes with shared services, admin and operations management. Manage classes, fees, admissions and communication.',
      buttonColor: 'bg-red-500 hover:bg-red-600',
      logoBgColor: 'bg-blue-500',
      url: TEMPLATE_ROUTES['schoolex'],
    },
    {
      id: 'dawafox',
      name: 'DawaFox',
      logo: DawaFoxIcon,
      illustration: DawaFoxIllustration,
      description:
        'Manage pharmacy and medical shop operations with multi-store and vendor support. Track medicines, expiry alerts, stock levels and billing.',
      buttonColor: 'bg-pink-500 hover:bg-pink-600',
      logoBgColor: 'bg-pink-500',
      url: TEMPLATE_ROUTES['erp-system'],
    },
    {
      id: 'smart-dhaba',
      name: 'Smart Dhaba',
      logo: SmartDhabaIcon,
      illustration: SmartDhabaIllustration,
      description:
        'Manage restaurants, food outlets and takeaways with centralized vendor and purchase controls. Track orders, recipes, inventory and daily reconciliations.',
      buttonColor: 'bg-red-500 hover:bg-red-600',
      logoBgColor: 'bg-pink-500',
      url: TEMPLATE_ROUTES['smart-dhaba'],
    },
    {
      id: 'billwala',
      name: 'Billwala',
      logo: BillwalaIcon,
      illustration: BillwalaIllustration,
      description:
        'Manage billing workflows for multiple businesses with unlimited vendor and customer support. Create invoices, track payments and monitor financial reports.',
      buttonColor: 'bg-blue-500 hover:bg-blue-600',
      logoBgColor: 'bg-blue-500',
      url: TEMPLATE_ROUTES['billwala'],
    },
    {
      id: 'yudanh',
      name: 'Yudanh',
      logo: UdanhrIcon,
      illustration: UdanhrIllustration,
      description:
        'Manage HR operations for multiple businesses under one system. Attendance, payroll, shifts and employee profiles made simple.',
      buttonColor: 'bg-pink-500 hover:bg-pink-600',
      logoBgColor: 'bg-blue-500',
      url: '#', // Add route when available
    },
  ]

  const featureIcons = [
    { name: 'Dashboard', icon: LayoutDashboard, color: 'text-blue-600' },
    { name: 'Website', icon: Globe, color: 'text-green-600' },
    { name: 'User App', icon: User, color: 'text-purple-600' },
    { name: 'Super Admin', icon: Settings, color: 'text-orange-600' },
  ]

  return (
    <motion.section
      className="py-12 sm:py-16 md:py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className=" mx-auto space-y-16 sm:space-y-20 md:space-y-24">
        {productModules.map((product, index) => (
          <motion.div
            key={product.id}
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {/* Background with 10% opacity */}
            {index % 2 === 0 && (
              <div className="absolute inset-0 bg-gradient-light-blue-purple opacity-10 rounded-2xl"></div>
            )}
            {/* Left Side - Content */}
            <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center rounded-2xl p-6 sm:p-8 md:p-10" >


              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  {/* Hexagonal Logo */}
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 ${product.logoBgColor} flex items-center justify-center p-2 sm:p-3 flex-shrink-0`}
                    style={{
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    }}
                  >
                    <img
                      src={getSvgSrc(product.logo)}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                    {product.name}
                  </h2>
                </div>
                <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  {product.description}
                </p>

                {/* Feature Icons */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {featureIcons.map((feature, idx) => {
                    const IconComponent = feature.icon
                    return (
                      <div
                        key={idx}
                        className="w-20 h-20 bg-white border border-gray-200 rounded-lg flex flex-col items-center justify-center p-3 shadow-sm hover:shadow-lg transition-all hover:scale-105 group"
                      >
                        <IconComponent
                          className={`w-6 h-6 mb-2 ${feature.color} group-hover:scale-110 transition-transform`}
                        />
                        <span className="text-xs text-gray-600 text-center leading-tight font-medium">
                          {feature.name}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* CTA Button */}
                {product.url !== '#' ? (
                  <Link href={product.url}>
                    <button
                      className={`${product.buttonColor} text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold transition-all hover:shadow-lg text-sm sm:text-base flex items-center gap-2 group`}
                    >
                      Explore the Product
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                ) : (
                  <button
                    className={`${product.buttonColor} text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold transition-all hover:shadow-lg text-sm sm:text-base flex items-center gap-2 group cursor-not-allowed opacity-60`}
                    disabled
                  >
                    Explore the Product
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>

              {/* Right Side - Illustration */}
              <div>
                <div className="relative h-64 sm:h-80 md:h-96 lg:h-[400px]  flex items-center justify-center overflow-hidden  ">
                  <img
                    src={getImageSrc(product.illustration)}
                    alt={product.name}
                    className="w-full h-full object-contain p-4"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
