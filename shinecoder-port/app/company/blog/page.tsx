'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'
import { blogPosts } from '@/lib/blogData'
import {
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight
} from 'react-icons/fa'
import blogImage1 from '@/assets/blog/Image Circle-1.png'
import blogImage2 from '@/assets/blog/Image Circle-2.png'
import blogImage3 from '@/assets/blog/Image Circle-3.png'
import blogImage4 from '@/assets/blog/Image Circle-4.png'
import blogImage5 from '@/assets/blog/Image Circle-5.png'
import blogImage6 from '@/assets/blog/Image Circle-6.png'
import blogImageMain from '@/assets/blog/Image Circle.png'

const blogCategories = [
  { id: 'all', label: 'All', image: blogImageMain },
  { id: 'innovations', label: 'Innovations', image: blogImage1 },
  { id: 'comparison', label: 'Comparison', image: blogImage2 },
  { id: 'guides', label: 'Guides', image: blogImage3 },
  { id: 'informative', label: 'Informative', image: blogImage4 },
  { id: 'news', label: 'News', image: blogImage5 },
  { id: 'updates', label: 'Updates', image: blogImage6 },
]

export default function BlogPage() {
  const product = dropdownData.company.items.find(item => item.title === 'Blog')
  const [activeCategory, setActiveCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const postsPerPage = 6

  const filteredPosts = activeCategory === 'all'
    ? blogPosts
    : blogPosts.filter(post => post.category === activeCategory)

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage)

  const getImageSrc = (src: any): string => {
    if (typeof src === 'string') return src
    if (src?.src) return src.src
    if (src?.default) return src.default
    return ''
  }

  return (
    <ProductPageTemplate
      title={product?.title || 'Blog'}
      subtitle="Latest Insights"
      description={product?.description || 'Latest insights, tutorials, and industry news from our team.'}
      icon={product?.icon}
      heroBgColor="from-gray-50 to-white"
    >
      {/* Recent News & Article Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              RECENT NEWS & ARTICLE
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
              We recommended you to subscribe to our newsletter, drop your email below to get daily update about us.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white dark:bg-gray-800 border-2 border-gray-800 dark:border-gray-200 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-lg"
              >
                Start Free Trial
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white dark:bg-gray-800 border-2 border-gray-800 dark:border-gray-200 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-lg"
              >
                Explore Modules
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-navy">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="bg-gray-100 dark:bg-gray-800 px-6 py-3 rounded-lg inline-block">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-200">
                Welcome to the Shinecoder Blog
              </h3>
            </div>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12"
          >
            {blogCategories.map((category) => {
              const isActive = activeCategory === category.id
              return (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setActiveCategory(category.id)
                    setCurrentPage(1)
                  }}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-lg font-medium transition-all ${isActive
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-800 dark:bg-gray-700 text-gray-300 dark:text-gray-200 hover:bg-gray-700 dark:hover:bg-gray-600'
                    }`}
                >
                  <img
                    src={getImageSrc(category.image)}
                    alt={category.label}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm sm:text-base">{category.label}</span>
                </motion.button>
              )
            })}
          </motion.div>

          {/* Blog Cards Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12"
          >
            {paginatedPosts.map((post, index) => (
              <Link key={post.id} href={`/company/blog/${post.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onHoverStart={() => setHoveredCard(post.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                >
                  {/* Blog Image */}
                  <div className="relative w-full h-64 overflow-hidden">
                    <img
                      src={getImageSrc(post.image)}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />

                    {/* Hover Overlay with Read More Button */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredCard === post.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-black/60 flex items-center justify-center z-10"
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{
                          opacity: hoveredCard === post.id ? 1 : 0,
                          scale: hoveredCard === post.id ? 1 : 0.8,
                          y: hoveredCard === post.id ? 0 : 20,
                        }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-lg transition-colors"
                      >
                        <span>Read More</span>
                        <motion.div
                          animate={{
                            x: hoveredCard === post.id ? [0, 5, 0] : 0,
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <FaArrowRight className="w-4 h-4" />
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>

          {/* Pagination */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center items-center gap-2"
            >
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg transition-all ${currentPage === 1
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
              >
                <FaChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-lg font-semibold transition-all ${currentPage === page
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg transition-all ${currentPage === totalPages
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
              >
                <FaChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </ProductPageTemplate>
  )
}
