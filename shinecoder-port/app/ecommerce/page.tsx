'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Check, Monitor, Laptop, Tablet, Smartphone } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

// Import category images
import ElectronicImage from '@/assets/E-commerce/Electronic.png'
import ToysImage from '@/assets/E-commerce/Toys.png'
import AutomotiveImage from '@/assets/E-commerce/Automotive Parts & Accessories.png'
import FashionImage from '@/assets/E-commerce/Fashion.png'
import CosmeticsImage from '@/assets/E-commerce/Cosmetics.png'
import FitnessImage from '@/assets/E-commerce/Fitness Supplies.png'
import GroceryImage from '@/assets/E-commerce/Grocery.png'
import FurnitureImage from '@/assets/E-commerce/Furniture.png'
import CleaningImage from '@/assets/E-commerce/Cleaning Supplies.png'
import JewelleryImage from '@/assets/E-commerce/Artificial Jewellery.png'
import BooksImage from '@/assets/E-commerce/Books.png'
import WhyChooseImage from '@/assets/E-commerce/WHY BUSINESSES CHOOSE OUR E-COMMERCE SYSTEM].png'
import { AskYourQuestion } from '@/components/sections/AskYourQuestion'
import { Testimonials } from '@/components/sections/Testimonials'
import WhyChooseUs from '@/components/sections/WhyChooseUs'

// Helper function to get image source
const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export default function EcommerceHomePage() {
  const [question, setQuestion] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Question submitted:', question)
    setQuestion('')
  }

  const categories = [
    {
      title: 'ELECTRONIC',
      description: 'Built for electronic stores with a fast and responsive system, inventory and warranty tracking.',
      image: ElectronicImage,
      features: [
        'Product-running Scada storage model',
        'Warranty, parts and product data tracking',
        'Bulk upload for catalogs',
        'Multi-store + purchase tracking',
        'Vendor and brand management',
      ],
    },
    {
      title: 'TOYS',
      description: 'Manage multiple toys and kids products with advanced features and unlimited vendors with every category of toys.',
      image: ToysImage,
      features: [
        'Age-based filters',
        'Seasonal product mapping',
        'Stock management',
        'Vendor inventory',
        'Online tracking',
      ],
    },
    {
      title: 'AUTOMOTIVE PARTS & ACCESSORIES',
      description: 'Manage multiple businesses & unlimited vendors with advanced performances.',
      image: AutomotiveImage,
      features: [
        'Vehicle make and model filtering',
        'Spare parts catalog',
        'Variant search',
        'Vendor and supplier control',
        'Parts by bundle (kits) & category',
      ],
    },
    {
      title: 'FASHION',
      description: 'A complete fashion e-commerce system with easy, fast and rich features, it saves time.',
      image: FashionImage,
      features: [
        'Brands by color',
        'Seasonal images',
        'Attribute categories',
        'Fast checkout',
        'Flexible brand filters',
      ],
    },
    {
      title: 'COSMETICS',
      description: 'Perfect for beauty, skincare and personal care stores. Supports multi-business and unlimited vendors.',
      image: CosmeticsImage,
      features: [
        'Ingredients & allergen info',
        'Skin type filters',
        'Sensitive skin and formulas',
        'Multi-store views',
        'Multiple brand vendors',
      ],
    },
    {
      title: 'FITNESS SUPPLIES',
      description: 'Ideal for gyms, sporting goods, supplements and equipment. Manage multiple businesses & unlimited vendors with ease.',
      image: FitnessImage,
      features: [
        'Product combos',
        'Supplements info + expiration tracking',
        'Weighting / sizing options',
        'Team-based workout system',
        'Multi-store stocking',
      ],
    },
    {
      title: 'GROCERY',
      description: 'A fast, mobile-friendly grocery e-commerce solution. Manage multiple stores and unlimited vendors.',
      image: GroceryImage,
      features: [
        'Daily essentials & fresh, moving goods',
        'Delivery time slots',
        'Multi-vendor picking',
      ],
    },
    {
      title: 'FURNITURE',
      description: 'Manage multiple businesses and unlimited vendors with advanced features.',
      image: FurnitureImage,
      features: [
        'Product dimensions + material info',
        'Multiple images and 360° support',
        'Mega store management',
        'Vendor transparency',
        'Order tracking + delivery scheduling',
      ],
    },
    {
      title: 'CLEANING SUPPLIES',
      description: 'Manage multiple cleaning and hygiene product stores. Manage multiple businesses and unlimited vendors.',
      image: CleaningImage,
      features: [
        'Bulk order support',
        'Safety and hazard tracking',
        'Supplier management',
        'Lightweight checkout',
        'Inventory control',
      ],
    },
    {
      title: 'ARTIFICIAL JEWELLERY',
      description: 'Perfect for jewelry, showcasing artistry, fashion & bridal. Supports multiple businesses and unlimited vendors.',
      image: JewelleryImage,
      features: [
        'Exclusive designs',
        'Gemstone-based categories',
        'Vendor collections',
        'Jewellery and metal finishing',
        'Product combos',
      ],
    },
    {
      title: 'BOOKS',
      description: 'A complete e-commerce setup for bookstores, encyclopedias. Manage multiple stores and unlimited vendors.',
      image: BooksImage,
      features: [
        'Category and genre management',
        'Author-wise publication filters',
        'Reading type + edition details',
        'Search by ISBN',
        'Multi-vendor listings',
      ],
    },
  ]

  const whyChooseFeatures = [
    'Designed for any category',
    'Multi-business & unlimited vendors',
    'Fast, scalable and mobile-friendly',
    'Inventory, orders, customers & payments in one place',
    'Easy for sellers; smooth for customers',
    'Real-time reports and analytics',
  ]

  const deviceIcons = [
    { icon: Monitor, label: 'Dashboard', bgColor: 'bg-blue-100', textColor: 'text-blue-600' },
    { icon: Monitor, label: 'Website', bgColor: 'bg-pink-100', textColor: 'text-pink-600' },
    { icon: Monitor, label: 'User App', bgColor: 'bg-green-100', textColor: 'text-green-600' },
    { icon: Monitor, label: 'Super Admin', bgColor: 'bg-yellow-100', textColor: 'text-amber-700' },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
        {/* Hexagonal Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z' fill='%23000000'/%3E%3C/svg%3E")`,
              backgroundSize: '100px 100px',
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span style={{ color: '#EA3E69' }}>LAUNCH A POWERFUL</span>{' '}
            <span style={{ color: '#3842F5' }}>MULTI-CATEGORY</span>{' '}
            <span className="text-gray-900">E-COMMERCE SYSTEM</span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 max-w-3xl mx-auto px-4 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A retailers or owners one platform that supports multiple businesses, unlimited vendors and every product category. Manage inventory, orders, customers and payments from one admin dashboard.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button className="px-8 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-800 font-semibold hover:bg-gray-50 transition-all text-base sm:text-lg">
              Start From Trial
            </button>
            <button
              className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-all text-base sm:text-lg"
              style={{ backgroundColor: '#3842F5' }}
            >
              Explore Modules
            </button>
          </motion.div>
        </div>
      </section>

      {/* Category Sections */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 md:space-y-20">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Left Column - Text Content */}
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {category.title}
                </h2>
                <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                  {category.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                  {category.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="flex-shrink-0 mt-0.5 w-4 h-4 flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-green-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-sm sm:text-base text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Device Icons */}
                <div className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
                  {deviceIcons.map((device, idx) => {
                    const IconComponent = device.icon
                    return (
                      <div
                        key={idx}
                        className="flex flex-col items-center gap-2 group cursor-pointer"
                      >
                        <div className={`w-20 h-20 sm:w-24 sm:h-24 ${device.bgColor} rounded-xl flex items-center justify-center group-hover:scale-105 transition-all shadow-md p-2`}>
                          <div className="relative w-full h-full flex items-center justify-center">
                            {/* Desktop Monitor with Screen */}
                            <div className="relative w-full h-full">
                              {/* Monitor Frame */}
                              <div className={`absolute inset-0 rounded-lg border-2 ${device.textColor} border-opacity-40`}>
                                {/* Screen Display */}
                                <div className="absolute inset-0.5 rounded-md bg-white flex flex-col overflow-hidden">
                                  {/* Screen Content Area */}
                                  <div className="flex-1 flex items-center justify-center p-1.5">
                                    <div className={`w-full h-full ${device.bgColor} rounded flex items-center justify-center`}>
                                      <IconComponent className={`w-7 h-7 sm:w-8 sm:h-8 ${device.textColor} opacity-70`} />
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* Monitor Stand/Base */}
                              <div className={`absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-12 h-1.5 ${device.textColor} opacity-30 rounded-full`}></div>
                            </div>
                          </div>
                        </div>
                        <span className={`text-xs sm:text-sm ${device.textColor} font-bold text-center`}>
                          {device.label}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* Explore Button */}
                <button
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-all text-xs sm:text-sm flex items-center gap-2 group"
                  style={{ backgroundColor: '#EA3E69' }}
                >
                  Explore {category.title} Feature
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>

              {/* Right Column - Illustration */}
              <div>
                <div className="relative w-full h-56 sm:h-64 md:h-80 lg:h-[380px] flex items-center justify-center">
                  {/* Organic/Circular Frame */}
                  <div className="w-full h-full max-w-sm max-h-sm rounded-full bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-3 sm:p-4 md:p-6 shadow-lg">
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <Image
                        src={getImageSrc(category.image)}
                        alt={category.title}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-8 sm:py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
            {/* Left Column - Image */}
            <div className="relative">
              <div className="relative w-full h-[500px] sm:h-[600px] rounded-lg overflow-hidden">
                <Image
                  src={getImageSrc(WhyChooseImage)}
                  alt="Why Businesses Choose Our E-commerce System"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Right Column - Text */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                WHY BUSINESSES CHOOSE OUR E-COMMERCE SYSTEM
              </h2>
              <ul className="space-y-3 sm:space-y-4">
                {whyChooseFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <div className="flex-shrink-0 mt-0.5 w-4 h-4 flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-green-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

     
      <AskYourQuestion />
      <Testimonials />
      <WhyChooseUs />
      <Footer />
    </div>
  )
}
