'use client'

import { motion } from 'framer-motion'

// Import analytics image
import AnalyticsImage from '@/assets/saas/Analytics & Reports.png'

const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export function AnalyticsReports() {
  const features = [
    'Real-time dashboards',
    'Branch and business-wise performance',
    'Forecast insights',
  ]

  return (
    <motion.section
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-amber-50/30"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          {/* Left Image */}
          <div className="relative h-64 sm:h-80 md:h-96 lg:h-[450px] flex items-center justify-center overflow-hidden order-2 lg:order-1">
            <img
              src={getImageSrc(AnalyticsImage)}
              alt="Analytics & Reports"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2">
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 text-right lg:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Analytics & Reports
            </motion.h2>

            {/* Features List */}
            <ul className="space-y-3 sm:space-y-4">
              {features.map((feature, index) => {
                return (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <span className="text-blue-600 text-lg flex-shrink-0 mt-0.5">•</span>
                    <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                      {feature}
                    </span>
                  </motion.li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

