'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import {
  FaSearch,
  FaUsers,
  FaCogs,
  FaQuestionCircle,
  FaCommentDots,
  FaLightbulb,
  FaStar,
  FaArrowLeft,
  FaArrowRight,
} from 'react-icons/fa'

// Placeholder images - replace with actual images
const ctaCardImage = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop'
const articleImages = [
  'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop',
]

const knowledgeBaseCategories = [
  {
    id: 1,
    title: 'General',
    description: 'Default solution category, feel free to edit or delete it.',
    icon: FaSearch,
    secondaryIcon: FaUsers,
  },
  {
    id: 2,
    title: 'FAQs',
    description: 'FAQs Category',
    icon: FaQuestionCircle,
  },
  {
    id: 3,
    title: 'Product Feature and Update List',
    description: '',
    icon: FaLightbulb,
    showStar: true,
  },
]

const popularArticles = [
  {
    id: 1,
    title: 'Difference Between Regular License & Extended License.',
    image: articleImages[0],
  },
  {
    id: 2,
    title: 'How to install School Management System(Scoolex)',
    image: articleImages[1],
  },
  {
    id: 3,
    title: 'Change Log',
    image: articleImages[2],
  },
  {
    id: 4,
    title: 'Getting Started with Shinecoder Platform',
    image: articleImages[3],
  },
  {
    id: 5,
    title: 'API Documentation Guide',
    image: articleImages[4],
  },
]

const wrap = (i: number, len: number) => (i + len) % len

export default function SupportPage() {
  const [currentArticleIndex, setCurrentArticleIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const isHoverRef = useRef(false)
  const timerRef = useRef<number | null>(null)

  const maxIndex = Math.max(0, popularArticles.length - 3)

  const nextArticle = () => {
    setCurrentArticleIndex((p) => (p >= maxIndex ? 0 : p + 1))
  }
  const prevArticle = () => {
    setCurrentArticleIndex((p) => (p <= 0 ? maxIndex : p - 1))
  }

  useEffect(() => {
    const tick = () => {
      if (!isHoverRef.current) nextArticle()
      timerRef.current = window.setTimeout(tick, 5000)
    }
    timerRef.current = window.setTimeout(tick, 5000)
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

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
          {/* Title */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 sm:mb-10 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              style={{
                color: '#DC476B',
              }}
            >
              HI,
            </span>{' '}
            <span
              style={{
                color: '#5D416D',
              }}
            >
              HOW CAN WE HELP YOU?
            </span>
          </motion.h1>

          {/* Search Bar */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter the search term here..."
                className="w-full px-6 py-4 pr-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:border-transparent shadow-sm"
              />
              <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
            </div>
          </motion.div>

          {/* CTA Cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Browse Articles Card */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden"
            >
              <div className="relative w-full h-40 overflow-hidden">
                <img
                  src={ctaCardImage}
                  alt="Browse Articles"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <a
                  href="#knowledge-base"
                  className="text-blue-500 dark:text-blue-400 text-lg font-semibold hover:text-blue-600 dark:hover:text-blue-300 transition-colors block mb-2"
                >
                  Browse Articles
                </a>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Explore How-To's and learn best practices from our KB
                </p>
              </div>
            </motion.div>

            {/* Submit a Ticket Card */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden"
            >
              <div className="relative w-full h-40 overflow-hidden">
                <img
                  src={ctaCardImage}
                  alt="Submit a Ticket"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <a
                  href="#submit-ticket"
                  className="text-blue-500 dark:text-blue-400 text-lg font-semibold hover:text-blue-600 dark:hover:text-blue-300 transition-colors block mb-2"
                >
                  Submit a Ticket
                </a>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Describe your issue by filling out the support ticket form
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Knowledge Base Section */}
      <section id="knowledge-base" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16"
            style={{
              color: '#5D416D',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            KNOWLEDGE BASE
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {knowledgeBaseCategories.map((category, index) => {
              const Icon = category.icon
              const SecondaryIcon = (category as any).secondaryIcon
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer p-8 text-center"
                >
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      {category.id === 1 && SecondaryIcon ? (
                        <div className="relative">
                          <Icon className="w-16 h-16 text-gray-700 dark:text-gray-300" />
                          <SecondaryIcon className="absolute bottom-0 right-0 w-8 h-8 text-gray-500 dark:text-gray-400" />
                        </div>
                      ) : (
                        <>
                          <Icon className="w-16 h-16 text-gray-700 dark:text-gray-300" />
                          {(category as any).showStar && (
                            <FaStar className="absolute -top-1 -right-1 w-4 h-4 text-yellow-400" />
                          )}
                        </>
                      )}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {category.title}
                  </h3>
                  {category.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {category.description}
                    </p>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Most Popular Articles Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              style={{
                color: '#DC476B',
              }}
            >
              MOST POPULAR
            </span>{' '}
            <span
              style={{
                color: '#5D416D',
              }}
            >
              ARTICLES
            </span>
          </motion.h2>

          {/* Articles Slider */}
          <div
            className="relative max-w-6xl mx-auto"
            onMouseEnter={() => (isHoverRef.current = true)}
            onMouseLeave={() => (isHoverRef.current = false)}
          >
            {/* Left Arrow */}
            <button
              onClick={prevArticle}
              aria-label="Previous article"
              className="absolute left-0 sm:-left-4 md:-left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-800 dark:bg-gray-700 text-white hover:bg-gray-900 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-110 flex items-center justify-center shadow-lg"
            >
              <FaArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={nextArticle}
              aria-label="Next article"
              className="absolute right-0 sm:-right-4 md:-right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-800 dark:bg-gray-700 text-white hover:bg-gray-900 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-110 flex items-center justify-center shadow-lg"
            >
              <FaArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Cards Container */}
            <div className="overflow-hidden px-12 sm:px-16 md:px-20">
              <motion.div
                className="flex items-center will-change-transform gap-4 sm:gap-6"
                animate={{
                  x: `calc(-${currentArticleIndex * (100 / 3)}%)`,
                }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              >
                {popularArticles.map((article, index) => (
                  <div
                    key={article.id}
                    className="flex-shrink-0 w-full sm:w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.67rem)]"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3 }}
                      whileHover={{ scale: 1.05 }}
                      className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                    >
                      {/* Background Image */}
                      <div className="relative w-full h-64 sm:h-72 overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
                        {/* Content Overlay */}
                        <div className="absolute inset-0 flex flex-col justify-end p-6">
                          <h3 className="text-white text-lg sm:text-xl font-bold mb-4 line-clamp-2">
                            {article.title}
                          </h3>
                          <button className="self-start px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md font-semibold text-sm transition-colors">
                            Read More...
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: maxIndex + 1 }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentArticleIndex(index)}
                  className={`h-2 rounded-full transition-all ${index === currentArticleIndex
                    ? 'bg-gray-800 dark:bg-gray-200 w-8'
                    : 'bg-gray-300 dark:bg-gray-600 w-2'
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
