'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/components/providers/ThemeProvider'

export function ProjectJourney() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const steps = [
    {
      title: 'Discovery',
      description: 'We understand your idea, business requirements, goals, and market research to ensure product viability.',
      summary: 'The goal is simple: build exactly what you need, not guesswork.'
    },
    {
      title: 'Design',
      description: 'We focus on UI/UX designing, creating user-friendly interfaces, intuitive layouts, and a consistent brand experience.',
      summary: 'Beautiful interfaces that users love to interact with.'
    },
    {
      title: 'Development',
      description: 'We write clean code, build robust architecture, follow best practices, and maintain transparency with regular updates and demo sessions.',
      summary: 'Clean, scalable code that stands the test of time.'
    },
    {
      title: 'Delivery & Support',
      description: 'We launch your product, handle necessary deployments, and provide post-launch updates, monitoring, and support.',
      summary: 'Smooth deployment and ongoing support for your success.'
    },
  ]

  return (
    <section className={`py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 relative ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-red-500 to-purple-600 bg-clip-text text-transparent">
              PROJECT JOURNEY WITH
            </span>
            <br />
            <span className={isDark ? 'text-white' : 'text-gray-900'}>
              SHINECODER
            </span>
          </h2>
          <p className={`text-lg sm:text-xl md:text-2xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            From Idea To Deployment — Smooth And Straightforward
          </p>
        </motion.div>

        {/* Flow Chart */}
        <div className="relative">
          {/* Connecting Dashed Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 transform -translate-y-1/2 z-0">
            <div className="h-full border-t-2 border-dashed border-gray-300 dark:border-gray-600" style={{ width: 'calc(100% - 200px)', marginLeft: '100px' }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
            {steps.map((step, index) => {
              // Alternating up/down pattern: index 0 and 2 (Discovery, Development) are up, 1 and 3 (Design, Delivery) are down
              const isUp = index % 2 === 0
              const verticalOffset = isUp ? '-mt-8 lg:-mt-12' : 'mt-8 lg:mt-12'

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative bg-blue-600 dark:bg-blue-700 rounded-2xl p-6 sm:p-8 shadow-xl ${verticalOffset}`}
                >
                  {/* Three White Dots */}
                  <div className="flex gap-1.5 mb-4">
                    {[1, 2, 3].map((dot) => (
                      <div key={dot} className="w-2 h-2 rounded-full bg-white"></div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-white/90">
                      {step.description}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white mt-4">
                      {step.summary}
                    </p>
                  </div>

                  {/* Arrow connector for mobile/tablet */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                      <div className="w-0.5 h-12 bg-gray-300"></div>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-t-gray-300 border-l-transparent border-r-transparent"></div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

