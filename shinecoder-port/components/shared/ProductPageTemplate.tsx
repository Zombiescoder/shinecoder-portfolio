'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AskYourQuestion } from '@/components/sections/AskYourQuestion'
import { Testimonials } from '@/components/sections/Testimonials'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import { cn } from '@/lib/utils'

interface ProductPageTemplateProps {
  title: string
  subtitle?: string
  description: string
  icon?: string
  heroBgColor?: string
  children?: React.ReactNode
}

export function ProductPageTemplate({
  title,
  subtitle,
  description,
  icon,
  heroBgColor = 'from-blue-50 to-white',
  children
}: ProductPageTemplateProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const,
      },
    },
  }

  return (
    <motion.div
      className="min-h-screen bg-white text-gray-900 dark:bg-dark-navy dark:text-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Header />

      {/* Hero Section */}
      <motion.section
        variants={sectionVariants}
        className={cn(
          "relative pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b",
          heroBgColor
        )}
      >
        {/* Hexagonal Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z' fill='%233B82F6'/%3E%3C/svg%3E")`,
              backgroundSize: '100px 100px',
            }}
          ></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {icon && (
            <motion.div
              className="mb-6 flex justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={icon}
                alt={title}
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
              />
            </motion.div>
          )}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand-primary dark:text-brand-secondary">{title}</span>
            {subtitle && (
              <>
                <br />
                <span className="text-gray-800 dark:text-gray-200">{subtitle}</span>
              </>
            )}
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-10 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {description}
          </motion.p>
        </div>
      </motion.section>

      {/* Custom Content */}
      {children && (
        <motion.div variants={sectionVariants}>
          {children}
        </motion.div>
      )}

      {/* Ask Your Question Section */}
      <motion.div variants={sectionVariants}>
        <AskYourQuestion />
      </motion.div>

      {/* Testimonials Section */}
      <motion.div variants={sectionVariants}>
        <Testimonials />
      </motion.div>

      {/* Why Choose Us Section */}
      <motion.div variants={sectionVariants}>
        <WhyChooseUs />
      </motion.div>

      <Footer />
    </motion.div>
  )
}
