'use client'

/**
 * WhyChooseUs Component
 * 
 * IMPORTANT: Always use theme colors from tailwind.config.js:
 * - Brand colors: brand-primary, brand-secondary, brand-accent, brand-dark
 * - Pure colors: pure-white
 * - Never use hardcoded colors like #FFFFFF, #000000, etc.
 * - Check tailwind.config.js for available theme colors before adding new colors
 * 
 * Available theme colors:
 * - brand-primary: '#235EAD' (blue)
 * - brand-secondary: '#8B5CF6' (purple)
 * - brand-accent: '#EC4899' (pink)
 * - brand-dark: '#202745' (dark navy)
 * - pure-white: '#FFFFFF'
 */

import { motion } from 'framer-motion'
import { useTheme } from '@/components/providers/ThemeProvider'
import galertImage from '@/assets/home/Galert.png'

const WhyChooseUs = () => {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const features = [
    {
      number: '01',
      title: 'Tailored Software Solutions',
      description:
        'We design & develop every module around your requirements so your workflow stays smooth & efficient.',
    },
    {
      number: '02',
      title: 'Expert Full-Stack Team',
      description:
        'Our team brings strong experience across modern technologies and delivers high-quality, production-ready systems.',
    },
    {
      number: '03',
      title: 'Fast Delivery & Ongoing Support',
      description:
        'You get quick turnaround, reliable updates and a support team that stays active even after launch.',
    },
    {
      number: '04',
      title: 'Affordable Pricing with Quality',
      description:
        'We keep things cost-effective without cutting corners. You get quality, clarity and dependable results.',
    },
  ]

  const getSvgSrc = (src: any): string => {
    if (typeof src === 'string') return src
    if (src?.src) return src.src
    if (src?.default) return src.default
    return ''
  }

  return (
    <div
      className={`py-12 sm:py-16 md:py-20 transition-all duration-300 relative min-h-screen flex items-center justify-center ${isDark
        ? 'bg-gradient-to-br from-brand-dark via-brand-primary/20 to-brand-secondary/20'
        : 'bg-gradient-to-br from-brand-accent/5 via-pure-white via-brand-secondary/5 to-brand-primary/5'
        }`}
    >
      {/* Background overlay for better text readability */}
      <div
        className={`absolute inset-0 ${isDark ? 'bg-brand-dark/40' : 'bg-pure-white/20'
          }`}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          {/* Left Column - Content and Images */}
          <div className="space-y-6 sm:space-y-8">
            {/* Heading Section */}
            <div className="space-y-4 sm:space-y-6">
              <motion.h1
                className="text-5xl md:text-5xl whitespace-nowrap lg:text-7xl font-bold md:text-left text-center mb-16 leading-tight"
                initial={{ opacity: 0, y: -50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <span
                  className={`ml-2 ${isDark ? 'text-pure-white' : 'text-brand-dark'
                    }`}
                >
                  WHY CHOOSE
                </span>
                <span className="bg-gradient-to-r from-brand-accent via-brand-secondary to-brand-primary bg-clip-text text-transparent">
                  {' '}US
                </span>
              </motion.h1>

              <p
                className={`text-sm sm:text-base md:text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}
              >
                At Shinecoder, we build smart, scalable, and secure software
                solutions that simplify your business operations. Our goal is to
                empower companies with custom technology that delivers real
                results — faster, better, and cost-effective. From startups to
                enterprises, we ensure every client gets a solution that fits
                perfectly.
              </p>
            </div>

            {/* Images Section */}
            <div className="relative h-64 sm:h-72 md:h-80 lg:h-96">
              {/* Main Office Image */}
              <div className="absolute top-0 left-0 z-10">
                <div
                  className={`w-full h-full rounded-2xl shadow-2xl overflow-hidden ${isDark
                    ? 'bg-brand-dark/50 backdrop-blur-sm border border-brand-primary/30'
                    : 'bg-pure-white/80 backdrop-blur-sm border border-pure-white/50'
                    }`}
                >
                  <img
                    src={getSvgSrc(galertImage)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative p-4 sm:p-5 md:p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${isDark
                  ? 'bg-pure-white/10 backdrop-blur-md border border-pure-white/20 hover:bg-pure-white/15'
                  : 'bg-pure-white/60 backdrop-blur-md border border-pure-white/40 hover:bg-pure-white/80'
                  } shadow-xl hover:shadow-2xl`}
              >
                {/* Number Badge */}
                <div
                  className={`absolute -top-3 sm:-top-4 -left-3 sm:-left-4 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-lg sm:text-xl md:text-2xl font-normal ${isDark
                    ? 'bg-pure-white/20 backdrop-blur-sm border border-pure-white/30'
                    : 'bg-pure-white/80 backdrop-blur-sm border border-pure-white/60'
                    } shadow-xl`}
                >
                  <span className="bg-gradient-to-r from-brand-accent via-brand-secondary to-brand-primary bg-clip-text text-transparent">
                    {feature.number}
                  </span>
                </div>

                {/* Content */}
                <div className="pt-3 sm:pt-4 space-y-2 sm:space-y-3">
                  <h3
                    className={`text-base sm:text-lg font-normal ${isDark ? 'text-pure-white' : 'text-brand-dark'
                      }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'
                      }`}
                  >
                    {feature.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-primary/10 via-brand-accent/10 to-brand-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhyChooseUs
