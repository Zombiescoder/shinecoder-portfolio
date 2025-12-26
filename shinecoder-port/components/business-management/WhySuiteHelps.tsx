'use client'

import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Building2,
  Users,
  Zap,
  Shield,
  ArrowRight,
} from 'lucide-react'

// Import images from OurProjects
import Project1 from '@/assets/home/OurProjects/iPad Pro (landscape).svg'
import Project2 from '@/assets/home/OurProjects/iPad Pro (landscape) (1).svg'
import Project3 from '@/assets/home/OurProjects/iPad Pro (landscape) (2).svg'
import Project4 from '@/assets/home/OurProjects/iPad Pro (landscape) (3).svg'
import Project5 from '@/assets/home/OurProjects/iPad Pro (landscape) (4).svg'

// Helper function to get SVG source
const getSvgSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export function WhySuiteHelps() {
  const features = [
    {
      title: 'One Dashboard for Everything',
      description: 'Handle sales, inventory, finance, HR and vendors in one place.',
      icon: LayoutDashboard,
      iconColor: 'text-blue-400',
      bgGradient: 'from-blue-500/20 to-blue-600/20',
      image: Project1,
    },
    {
      title: 'Unlimited Businesses & Vendors',
      description:
        'Operate multiple brands, outlets or companies without much hassel. Including Daily Deals',
      icon: Building2,
      iconColor: 'text-green-400',
      bgGradient: 'from-green-500/20 to-green-600/20',
      image: Project2,
    },
    {
      title: 'Role-Based Access',
      description: 'Give teams only the access they need, across all modules.',
      icon: Users,
      iconColor: 'text-purple-400',
      bgGradient: 'from-purple-500/20 to-purple-600/20',
      image: Project3,
    },
    {
      title: 'Smooth, Scalable & Easy to Use',
      description:
        'Works for startups, mid-sized companies and enterprise-level operations.',
      icon: Zap,
      iconColor: 'text-yellow-400',
      bgGradient: 'from-yellow-500/20 to-yellow-600/20',
      image: Project4,
    },
    {
      title: 'Secure & Reliable Performance',
      description:
        'Your data stays protected with strong security, regular backups and stable system performance across all modules.',
      icon: Shield,
      iconColor: 'text-red-400',
      bgGradient: 'from-red-500/20 to-red-600/20',
      image: Project5,
    },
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
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-10 md:mb-12 px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
            WHY THIS SUITE HELPS
          </span>

          <span className="text-gray-800">
            <span className=" pb-2"> YOUR BUSINESS</span>
          </span>
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-2 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            // First 3 cards span 2 columns each, last 2 cards span 3 columns each
            const colSpan = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
            return (
              <motion.div
                key={index}
                className={`bg-gray-800 rounded-xl p-4 sm:p-6 border border-white/10 relative group cursor-pointer overflow-hidden h-full ${colSpan}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                {/* Background gradient on hover - subtle overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0`}
                ></div>
                <div className="relative z-10 h-full flex flex-col">
                  {/* Top Right Arrow Button */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white/10 group-hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 shadow-lg">
                    <ArrowRight className="w-4 h-4 text-gray-800" />
                  </div>
                  <div className="mb-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gray-700/50 group-hover:bg-gray-700 flex items-center justify-center transition-colors">
                      <IconComponent
                        className={`w-6 h-6 sm:w-7 sm:h-7 ${feature.iconColor}`}
                      />
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {feature.description}
                  </p>

                  {/* Image Preview */}
                  <div className="mt-auto w-full min-h-[128px] sm:min-h-[160px] md:min-h-[192px] rounded-lg flex items-center justify-center border border-gray-600/50 group-hover:border-gray-500 transition-all duration-300 overflow-hidden relative bg-gray-700/50 group-hover:bg-gray-600/50">
                    {/* Background Image */}
                    <img
                      src={getSvgSrc(feature.image)}
                      alt={feature.title}
                      className="absolute inset-0 w-full h-full  p-2 sm:p-3 transition-transform duration-300 group-hover:scale-105 z-0"
                      draggable={false}
                    />
                    {/* Hover Overlay with Text and Arrow - Gradient overlay so image shows through */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end pb-3 sm:pb-4 z-10">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.3 }}
                        className="text-center px-3 sm:px-4 mb-2 sm:mb-3"
                      >
                        <h4 className="text-white text-xs sm:text-sm md:text-base font-bold mb-1 drop-shadow-lg">
                          {feature.title}
                        </h4>
                        <p className="text-gray-200 text-[10px] sm:text-xs drop-shadow-md line-clamp-2">
                          {feature.description}
                        </p>
                      </motion.div>
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.3 }}
                        className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
                      >
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-800" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}
