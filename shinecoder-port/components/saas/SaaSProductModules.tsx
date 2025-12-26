'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

// Import product logos from saas folder
import DawaFoxLogo from '@/assets/saas/dawafox-logo.png'
import DudeHotelLogo from '@/assets/saas/Dudehotel-logo.png'
import ScoolexLogo from '@/assets/saas/scoolex-logo.png'
import RetailoLogo from '@/assets/saas/retailo-logo.png'
import SmartDhabaLogo from '@/assets/saas/smartdhba-logo.png'

// Import product illustrations from saas folder
import DawaFoxIllustration from '@/assets/saas/dawafox.png'
import DudeHotelIllustration from '@/assets/saas/dude-hotel.png'
import ScoolexIllustration from '@/assets/saas/Scoolex.png'
import RetailoIllustration from '@/assets/saas/retailo.png'

// Import Dudecrm from original location (not in saas folder)
import DudecrmIcon from '@/assets/home/Ourproduct/Dudecrm.svg'
import DudecrmIllustration from '@/assets/Business/Illustration/Dudecrm.png'
import SmartDhabaIllustration from '@/assets/Business/Illustration/Smartdhaba.png'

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

// Define routes
const TEMPLATE_ROUTES: Record<string, string> = {
  'dude-crm': '/business-management/dude-crm-software',
  'smart-hotel': '/business-management/hotel-management',
  'retailo': '/business-management/retail-pos-system',
  'scoolex': '/business-management/scoolex',
  'dawafox': '/business-management/erp-system',
  'smart-dhaba': '/business-management/smart-dhaba',
}

export function SaaSProductModules() {
  const productModules = [
    {
      id: 'dudecrm',
      name: 'DudeCRM',
      logo: DudecrmIcon,
      illustration: DudecrmIllustration,
      isSvgLogo: true,
      description:
        'A cloud-based CRM designed for companies that manage multiple branches or business units. Built to lead management, sales tracking & customer engagement.',
      features: [
        'Multi-currency and multi-branch CRM',
        'Lead capture, routing and assignment',
        'Customer and vendor database',
        'Campaigns + email/SMS/IVR',
        'Tasks, reminders and follow-ups',
        'Email and WhatsApp communication',
        'Branch-wise reports and analytics',
        'Role-based access control',
        'Multi-device access (Web + Mobile)',
      ],
      buttonColor: 'bg-blue-600 hover:bg-blue-700',
      logoBgColor: 'bg-blue-500',
      url: TEMPLATE_ROUTES['dude-crm'],
    },
    {
      id: 'smart-dhaba',
      name: 'Smart Dhaba',
      logo: SmartDhabaLogo,
      illustration: SmartDhabaIllustration,
      isSvgLogo: false,
      description:
        'A restaurant SaaS platform built for quick service, onboarding, dine-in and multi-outlet food chains.',
      features: [
        'Multi-restaurant/outlet dashboard',
        'Table, takeaway and delivery management',
        'POS (kitchen screen and waiter app)',
        'Menu, recipes and modifiers',
        'Stock, purchase and vendor control',
        'POS billing with discounts and coupons',
        'Daily sales reports and settlement',
        'Staff, roles and work management',
        'Cloud-sync for real-time updates',
      ],
      buttonColor: 'bg-red-600 hover:bg-red-700',
      logoBgColor: 'bg-red-500',
      url: TEMPLATE_ROUTES['smart-dhaba'],
    },
    {
      id: 'retailo',
      name: 'Retallio',
      logo: RetailoLogo,
      illustration: RetailoIllustration,
      isSvgLogo: false,
      description:
        'A full retail POS and store ERP system designed for stores, supermarkets and retail chains.',
      features: [
        'Multi-store management',
        'Seamless billing and checkout',
        'Product catalog with variants',
        'Stock control and transfers',
        'Purchase orders, vendors and returns',
        'Expense tracking',
        'GST/tax billing and invoices',
        'Branch-wise sales performance',
        'Cloud backup + real-time sync',
      ],
      buttonColor: 'bg-blue-600 hover:bg-blue-700',
      logoBgColor: 'bg-blue-500',
      url: TEMPLATE_ROUTES['retailo'],
    },
    {
      id: 'scoolex',
      name: 'Scoolex',
      logo: ScoolexLogo,
      illustration: ScoolexIllustration,
      isSvgLogo: false,
      description:
        'A lightweight SaaS system for schools, academies and coaching institutes.',
      features: [
        'Multi-school dashboard',
        'Admission and inquiry management',
        'Courses, classes and batches',
        'Student profiles and attendance',
        'Fee collection and due reminders',
        'Teacher, staff and management',
        'Assignments and syllabus',
        'Online exams (optional)',
        'Reports and analytics',
      ],
      buttonColor: 'bg-red-600 hover:bg-red-700',
      logoBgColor: 'bg-blue-500',
      url: TEMPLATE_ROUTES['scoolex'],
    },
    {
      id: 'dude-hotel',
      name: 'Dude Hotel',
      logo: DudeHotelLogo,
      illustration: DudeHotelIllustration,
      isSvgLogo: false,
      description:
        'A cloud-ready hotel management system for single to multi-property operations.',
      features: [
        'Multi-property support',
        'Room booking and reservations',
        'Check-in / Check-out management',
        'Guest profiles and history',
        'Front desk operations',
        'Housekeeping services',
        'Vendor and purchase management',
        'Restaurant/catering (Optional)',
        'Detailed reports + analytics',
      ],
      buttonColor: 'bg-amber-600 hover:bg-amber-700',
      logoBgColor: 'bg-amber-600',
      url: TEMPLATE_ROUTES['smart-hotel'],
    },
    {
      id: 'dawafox',
      name: 'DawaFox',
      logo: DawaFoxLogo,
      illustration: DawaFoxIllustration,
      isSvgLogo: false,
      description:
        'A pharmacy and medical shop SaaS platform with strong inventory control.',
      features: [
        'Multi-store pharmacy management',
        'Medicine master with expiry',
        'Stock tracking and expiry alerts',
        'Purchase and vendor management',
        'Batch/LOT/serial-code scanning',
        'Customer profiles and prescriptions',
        'GST/tax billing',
        'Sales and expense tracking',
        'Inventory, sales and profit reports',
      ],
      buttonColor: 'bg-pink-600 hover:bg-pink-700',
      logoBgColor: 'bg-pink-500',
      url: TEMPLATE_ROUTES['dawafox'],
    },
  ]

  return (
    <motion.section
      id="modules"
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20 md:space-y-24">
        {productModules.map((product, index) => (
          <motion.div
            key={product.id}
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="">
              <div className="mb-3 sm:mb-4 w-full flex justify-center items-center">
                <img
                  src={product.isSvgLogo ? getSvgSrc(product.logo) : getImageSrc(product.logo)}
                  alt={product.name}
                  className="h-12 sm:h-16 md:h-20 w-auto object-contain"
                />
              </div>
              {/* Content Side - Left */}
              <div className='relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center'>


                <div>
                  {/* Logo and Title - Centered */}
                  <div className="flex flex-col items-center mb-6 sm:mb-8">

                    {/* <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center">
                    {product.name}
                  </h2> */}
                  </div>

                  <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed text-center lg:text-left">
                    {product.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2 sm:space-y-3 mb-8">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3">
                        <span className="text-blue-600 text-base flex-shrink-0 mt-0.5">•</span>
                        <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>


                </div>

                {/* Illustration Side - Right */}
                <div>
                  <div className="relative h-64 sm:h-80 md:h-96 lg:h-[450px] flex items-center justify-center overflow-hidden">
                    <img
                      src={getImageSrc(product.illustration)}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
              {/* View More Button */}
              {product.url && (
                <Link href={product.url} className="flex justify-center w-full">
                  <button
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold transition-all hover:shadow-lg text-sm sm:text-base flex items-center gap-2 group"
                  >
                    View More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}

