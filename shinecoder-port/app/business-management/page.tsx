'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AskYourQuestion } from '@/components/sections/AskYourQuestion'
import { Testimonials } from '@/components/sections/Testimonials'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import {
  BusinessManagementHero,
  ProductModules,
  WhySuiteHelps,
} from '@/components/business-management'

export default function BusinessManagementPage() {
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
      className="min-h-screen bg-white text-gray-900"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Header />

      {/* Hero Section */}
      <BusinessManagementHero />

      {/* Product Modules Section */}
      <ProductModules />

      {/* Why This Suite Helps Your Business Section */}
      <WhySuiteHelps />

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
