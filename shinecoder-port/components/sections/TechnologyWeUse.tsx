'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/components/providers/ThemeProvider'
import Image from 'next/image'
import Frame1321318044 from '@/assets/About/Frame 1321318044.png'
import Frame1321318046 from '@/assets/About/Frame 1321318046.png'
import Frame1321318047 from '@/assets/About/Frame 1321318047.png'
import Frame1321318048 from '@/assets/About/Frame 1321318048.png'
import Frame1321318049 from '@/assets/About/Frame 1321318049.png'
import Group1321318251 from '@/assets/About/Group 1321318251.png'
import Vector14 from '@/assets/About/Vector 14.png'

// Helper function to get image source
const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export function TechnologyWeUse() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const technologies = [
    { name: 'Angular', image: Frame1321318044 },
    { name: 'TypeScript', image: Frame1321318046 },
    { name: 'Tailwind CSS', image: Frame1321318047 },
    { name: 'DaisyUI', image: Frame1321318048 },
    { name: 'Sass', image: Frame1321318049 },
    { name: 'Proline UI', image: Group1321318251 },
  ]

  return (
    <section className={`py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 relative ${isDark ? 'bg-gray-50' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="relative inline-flex items-center justify-center">
            <img
              src={getImageSrc(Vector14)}
              alt=""
              className="absolute inset-0 w-full h-full object-contain pointer-events-none opacity-90"
              style={{
                width: '120%',
                height: '120%',
                left: '-10%',
                top: '-10%',
              }}
            />
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 relative z-10 px-8 sm:px-12 py-3 sm:py-4 ${isDark ? 'text-gray-900' : 'text-gray-900'}`}
            >
              Technology We Use
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center space-y-4 group"
            >
              {/* Icon Container - White rounded square with shadow */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-xl bg-white shadow-lg flex items-center justify-center p-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                <Image
                  src={getImageSrc(tech.image)}
                  alt={tech.name}
                  width={80}
                  height={80}
                  className="object-contain w-full h-full"
                />
              </div>
              {/* Technology Name */}
              <p className={`text-sm sm:text-base font-medium text-center ${isDark ? 'text-gray-700' : 'text-gray-700'}`}>
                {tech.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

