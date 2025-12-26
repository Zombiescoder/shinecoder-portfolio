'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { FaArrowRight } from 'react-icons/fa'
import { useState } from 'react'

// Import product icons
import DudecrmIcon from '@/assets/home/Ourproduct/Dudecrm.svg'
import SmartHotelIcon from '@/assets/home/Ourproduct/Dude Hotel.svg'
import RetailoIcon from '@/assets/home/Ourproduct/dawafox.svg'
import SmartDhabaIcon from '@/assets/home/Ourproduct/smartdhaba.svg'
import KaroDealIcon from '@/assets/home/Ourproduct/karodeal.svg'
import ScoolexIcon from '@/assets/home/Ourproduct/scoolex.svg'
import BillwalaIcon from '@/assets/home/Ourproduct/Billwala.svg'
import ViewAllIcon from '@/assets/home/Ourproduct/udanhr.svg'

// Import background image
import mapBackground from '@/assets/home/map.svg'

// Helper function to get SVG source
const getSvgSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

const products = [
  {
    name: 'Dude CRM',
    icon: DudecrmIcon,
    description: 'A complete customer management system that helps businesses acquire leads, track interactions...',
    color: 'blue',
  },
  {
    name: 'Smart Hotel',
    icon: SmartHotelIcon,
    description: 'A hotel management platform that streamlines bookings, room operations, guest services and billing for...',
    color: 'brown',
  },
  {
    name: 'Retailo',
    icon: RetailoIcon,
    description: 'A retail POS and billing solution built for shops and supermarkets with fast checkout, stock tracking and multi-branch support...',
    color: 'blue',
  },
  {
    name: 'Smart Dhaba',
    icon: SmartDhabaIcon,
    description: 'A simple and efficient restaurant POS designed for quick service orders, kitchen and food stalls with smooth order handling.',
    color: 'brown',
  },
  {
    name: 'Karo Deal',
    icon: KaroDealIcon,
    description: 'A ready-to-launch online store system for individual sellers, complete with product...',
    color: 'blue',
  },
  {
    name: 'Scoolex',
    icon: ScoolexIcon,
    description: 'An educational website and management suite designed for schools and institutes, offering seamless...',
    color: 'brown',
  },
  {
    name: 'Billwala',
    icon: BillwalaIcon,
    description: 'A lightweight invoicing and billing app for small businesses, supporting GST, seamless payment tracking...',
    color: 'blue',
  },
  {
    name: 'View All Products',
    icon: ViewAllIcon,
    description: 'Browse every ERP, POS, CRM, eCommerce and SaaS solution for your business.',
    color: 'green',
  },
]

interface ProductCardProps {
  product: typeof products[0]
  index: number
  delay: number
  accentBlob?: boolean
}

function ProductCard({ product, index, delay, accentBlob }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="relative group">
      <motion.a
        href={`/products/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
        aria-label={product.name}
        initial={{ opacity: 0, y: 50, x: -20 }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{
          delay,
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
        whileHover={{ y: -10, scale: 1.02 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className={cn(
          'block rounded-xl sm:rounded-2xl p-4 sm:p-6 h-full backdrop-blur border transition-all duration-300',
          'bg-white/5 dark:bg-gray-800/70 hover:bg-white/10 dark:hover:bg-gray-800',
          'border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-[0_20px_40px_rgba(255,107,107,0.3)]',
          'focus:outline-none focus:ring-2 focus:ring-red-500/50',
          'cursor-pointer'
        )}
      >
        {/* Top-right decorative elements on hover */}
        <div className="pointer-events-none absolute top-3 right-3 w-24 h-24 rounded-full bg-purple-200/60 blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />
        <div className="pointer-events-none absolute top-8 right-10 w-2.5 h-2.5 rounded-full bg-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-500" />
        <div className="pointer-events-none absolute top-14 right-6 w-1.5 h-1.5 rounded-full bg-fuchsia-600 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100" />

        <div className="flex flex-col h-full gap-3 sm:gap-4 relative z-10">
          {/* Image / Icon with gradient border */}
          <div className="relative">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl grid place-items-center shadow-lg overflow-hidden p-0.5"
              style={{
                background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
              }}
            >
              <div className="w-full h-full bg-white dark:bg-gray-100 rounded-md sm:rounded-lg grid place-items-center">
                <motion.div
                  animate={isHovered ? { rotate: [0, -8, 8, -8, 0] } : { rotate: 0 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                >
                  <img
                    src={getSvgSrc(product.icon)}
                    alt={product.name}
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                    draggable={false}
                  />
                </motion.div>
              </div>
            </div>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug group-hover:bg-gradient-to-r group-hover:from-[#ff6b6b] group-hover:to-[#4ecdc4] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
            {product.name}
          </h3>

          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1 line-clamp-3">
            {product.description}
          </p>

          <span className="text-xs sm:text-sm font-semibold text-red-600 dark:text-red-400 group-hover:bg-gradient-to-r group-hover:from-[#ff6b6b] group-hover:to-[#4ecdc4] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
            Click Here…
          </span>
        </div>
      </motion.a>

      {accentBlob && (
        <div
          className="pointer-events-none absolute -bottom-5 -right-5 w-24 h-24 rounded-full blur-2xl opacity-40"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.25), rgba(78, 205, 196, 0.25))',
          }}
        />
      )}
    </div>
  )
}

export function Products() {
  // Calculate diagonal delay for staggered animation
  const getDiagonalDelay = (index: number) => {
    const row = Math.floor(index / 4)
    const col = index % 4
    return (row + col) * 0.08
  }

  return (
    <section
      className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 overflow-hidden"
      style={{
        backgroundImage: `url(${getSvgSrc(mapBackground)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
      }}
    >
      {/* Background gradients/blobs */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, rgba(78, 205, 196, 0.1) 0%, rgba(255, 107, 107, 0.1) 50%, rgba(139, 92, 246, 0.1) 100%)',
        }}
      />

      <div
        className="absolute -top-10 -right-10 w-96 h-96 rounded-full blur-3xl opacity-40 -z-10"
        style={{
          background: 'radial-gradient(40% 40% at 60% 40%, rgba(78, 205, 196, 0.25), transparent)',
        }}
      />

      <div
        className="absolute bottom-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-40 -z-10"
        style={{
          background: 'radial-gradient(40% 40% at 40% 60%, rgba(255, 107, 107, 0.25), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header with diagonal background split */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 relative"
        >
          {/* Diagonal background split */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-white dark:bg-transparent" />
            <div
              className="absolute right-0 top-0 bottom-0 w-1/2"
              style={{
                background: 'linear-gradient(135deg, rgba(196, 181, 253, 0.3), rgba(221, 214, 254, 0.2))',
              }}
            />
          </div>

          {/* Header content */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 relative z-10 py-6 px-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold flex items-center gap-2 lg:gap-3 flex-shrink-0">
              <span
                style={{
                  background: 'linear-gradient(90deg, #ff6b6b, #ec4899)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                OUR
              </span>
              <span
                style={{
                  background: 'linear-gradient(90deg, #8B5CF6, #3B82F6)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                PRODUCTS
              </span>
              <FaArrowRight className="text-blue-600 dark:text-blue-400 text-3xl sm:text-4xl lg:text-5xl flex-shrink-0" />
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-900 dark:text-gray-100 font-normal leading-relaxed flex-1">
              Our Products: ERP, POS, CRM, eCommerce & SaaS Solutions for Every Industry
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={product.name}
              product={product}
              index={index}
              delay={getDiagonalDelay(index)}
              accentBlob={index === 0 || index === 5}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

