'use client'

import { motion } from 'framer-motion'

// Import integration images
import IntegrationImage1 from '@/assets/saas/Integrations-1.png'
import IntegrationImage2 from '@/assets/saas/Integrations-2.png'

const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export function Integrations() {
  const features = [
    'Email + SMS',
    'WhatsApp messaging',
    'API access for external systems',
  ]

  return (
    <motion.section
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Integrations
        </motion.h2>

        {/* Top Section - Images and Features */}
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 items-center">
          {/* Left Image */}
          <div className="relative h-56 sm:h-72 md:h-80 flex items-center justify-center overflow-hidden bg-green-50/50 rounded-lg">
            <img
              src={getImageSrc(IntegrationImage1)}
              alt="Integrations"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Middle Features */}
          <div className="space-y-3 sm:space-y-4 bg-purple-50/50 rounded-lg p-6">
            {features.map((feature, index) => {
              return (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {feature}
                  </span>
                </motion.div>
              )
            })}
          </div>

          {/* Right Image */}
          <div className="relative h-56 sm:h-72 md:h-80 flex items-center justify-center overflow-hidden bg-green-50/50 rounded-lg">
            <img
              src={getImageSrc(IntegrationImage2)}
              alt="WhatsApp Integration"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

      </div>
    </motion.section>
  )
}

