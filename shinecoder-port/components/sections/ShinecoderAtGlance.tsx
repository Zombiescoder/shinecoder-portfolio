'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/components/providers/ThemeProvider'
import Image from 'next/image'
import { FaCheckCircle } from 'react-icons/fa'
import Group1321318214 from '@/assets/About/Group 1321318214.png'
import Image416 from '@/assets/About/image 416.png'

// Helper function to get image source
const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export function ShinecoderAtGlance() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const metrics = [
    { value: '20+', label: 'Occupational Impacts' },
    { value: '10+', label: 'Active Accounts' },
    { value: '6+', label: '' },
    { value: '100%', label: 'Satisfied Customers' },
    { value: 'End To End', label: 'Development & Support' },
    { value: '50+', label: 'Web/Mobile/Desktop/POS App' },
  ]

  return (
    <section className={`py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 relative ${isDark ? 'bg-white' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold ${isDark ? 'text-gray-900' : 'text-red-600'}`}>
            SHINECODER AT A GLANCE
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Side - Metrics List */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6"
          >
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-500 flex items-center justify-center">
                  <FaCheckCircle className="text-white text-lg sm:text-xl" />
                </div>
                <div>
                  <span className={`text-lg sm:text-xl md:text-2xl font-semibold ${isDark ? 'text-gray-900' : 'text-gray-900'}`}>
                    {metric.value}
                  </span>
                  {metric.label && (
                    <span className={`text-base sm:text-lg ml-2 ${isDark ? 'text-gray-600' : 'text-gray-600'}`}>
                      {metric.label}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - Overlapping Images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-64 sm:h-80 md:h-96 lg:h-[500px]"
          >
            {/* Top Image */}
            <div className="absolute top-0 left-0 w-full h-full rounded-2xl overflow-hidden shadow-xl border-2 border-gray-200 z-10">
              <Image
                src={getImageSrc(Group1321318214)}
                alt="Team meeting"
                fill
                className="object-cover"
              />
            </div>
            {/* Bottom Image - Overlapping */}
           
          </motion.div>
        </div>
      </div>
    </section>
  )
}

