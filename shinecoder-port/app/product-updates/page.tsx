'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FaHeart } from 'react-icons/fa'
import {
  FaTh,
  FaExchangeAlt,
  FaBalanceScale,
  FaBook,
  FaLightbulb,
  FaNewspaper,
  FaSync
} from 'react-icons/fa'

const filterOptions = [
  { id: 'all', label: 'All', icon: FaTh },
  { id: 'alternatives', label: 'Alternatives', icon: FaExchangeAlt },
  { id: 'comparison', label: 'Comparison', icon: FaBalanceScale },
  { id: 'guides', label: 'Guides', icon: FaBook },
  { id: 'informative', label: 'Informative', icon: FaLightbulb },
  { id: 'news', label: 'News', icon: FaNewspaper },
  { id: 'update', label: 'Update', icon: FaSync },
]

// Placeholder images - replace with actual images
const updateImages = [
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
]

const updateCards = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  image: updateImages[i],
  publisher: 'Update By Admin',
  title: 'Update! Karodeal v2.3 is Now Live with Exciting New Features',
  date: '12-04-2025',
  category: filterOptions[Math.floor(Math.random() * (filterOptions.length - 1)) + 1].id, // Random category except 'all'
}))

export default function ProductUpdatesPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredCards = activeFilter === 'all'
    ? updateCards
    : updateCards.filter(card => card.category === activeFilter)

  return (
    <div className="min-h-screen bg-white dark:bg-dark-navy">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
        {/* Hexagonal Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z' fill='%23000000'/%3E%3C/svg%3E")`,
              backgroundSize: '100px 100px',
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Title with Gradient */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              backgroundImage: 'linear-gradient(to right, #EC4899, #3B82F6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            LATEST UPDATES
          </motion.h1>

          {/* Intro Text */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-10 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We keep improving our products to give you a smoother, faster and more reliable experience. This page highlights everything we've released recently, along with what's coming next.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 sm:px-8 py-3 bg-white dark:bg-gray-800 border border-purple-500 dark:border-purple-400 text-purple-600 dark:text-purple-400 rounded-md font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all"
            >
              Start Free Trial
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 sm:px-8 py-3 bg-white dark:bg-gray-800 border border-purple-500 dark:border-purple-400 text-purple-600 dark:text-purple-400 rounded-md font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all"
            >
              Explore Modules
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-8 mt-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-5"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <span className="text-gray-700 dark:text-gray-300 font-normal text-sm sm:text-base whitespace-nowrap">
                Latest Update
              </span>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 flex-1">
                {filterOptions.map((filter) => {
                  const Icon = filter.icon
                  const isActive = activeFilter === filter.id
                  return (
                    <motion.button
                      key={filter.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium text-sm sm:text-base transition-all ${isActive
                        ? 'bg-blue-500 text-white'
                        : 'bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                        }`}
                    >
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span>{filter.label}</span>
                    </motion.button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Update Cards Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"
          >
            {filteredCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group"
              >
                {/* Image */}
                <div className="relative w-full h-48 sm:h-56 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  {/* Publisher */}
                  <p className="text-xs sm:text-sm text-purple-500 dark:text-purple-400 mb-2 font-medium">
                    {card.publisher}
                  </p>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-4 line-clamp-2">
                    {card.title}
                  </h3>

                  {/* Footer with Date and Like */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {card.date}
                    </span>
                    <button className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                      <FaHeart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
