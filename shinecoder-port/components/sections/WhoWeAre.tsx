'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/components/providers/ThemeProvider'
import Image from 'next/image'
import AboutBg from '@/assets/About/about-bg.svg'
import TeamImage from '@/assets/About/Group 1321318251.png'

// Helper function to get image source
const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export function WhoWeAre() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section className={`py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 relative overflow-hidden ${isDark ? 'bg-gradient-to-b from-dark-navy to-gray-900' : 'bg-gradient-to-b from-blue-50 to-white'}`}>
      {/* Background SVG */}
      <div className="absolute inset-0 w-full h-full opacity-10">
        <img
          src={getImageSrc(AboutBg)}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Side - Image with Badge */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] order-2 lg:order-1"
          >
            {/* 100+ Projects Badge - Overlapping top-left */}
           

            {/* Main team image */}
            <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={getImageSrc(TeamImage)}
                alt="Shinecoder team collaborating"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 sm:space-y-8 order-1 lg:order-2"
          >
            <div className="space-y-4">
              <p className={`text-sm sm:text-base font-medium uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                About Shinecoder
              </p>
              <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                WHO WE ARE
              </h1>
              <p className={`text-base sm:text-lg md:text-xl leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Shinecoder is a software development studio focused on building clean, modern and reliable digital solutions. We create websites, mobile apps, POS systems, ERP platforms, CRM tools.
              </p>
              <p className={`text-base sm:text-lg md:text-xl font-medium italic ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                We believe good technology should feel simple. Our work is built around that idea.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

