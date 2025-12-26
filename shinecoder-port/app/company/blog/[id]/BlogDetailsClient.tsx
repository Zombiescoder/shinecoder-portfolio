'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate'
import { dropdownData } from '@/components/layout/header/DropdownData'
import { BlogPost, blogPosts } from '@/lib/blogData'
import { FaArrowLeft, FaCalendar, FaUser, FaClock, FaTag, FaShareAlt } from 'react-icons/fa'
import Link from 'next/link'

interface BlogDetailsClientProps {
  blogId: number
  blogPost: BlogPost | undefined
}

export default function BlogDetailsClient({ blogId, blogPost }: BlogDetailsClientProps) {
  const router = useRouter()
  const product = dropdownData.company.items.find(item => item.title === 'Blog')

  const getImageSrc = (src: any): string => {
    if (typeof src === 'string') return src
    if (src?.src) return src.src
    if (src?.default) return src.default
    return ''
  }

  // Get related posts (same category, excluding current post)
  const relatedPosts = blogPosts
    .filter(post => post.category === blogPost?.category && post.id !== blogId)
    .slice(0, 3)

  if (!blogPost) {
    return (
      <ProductPageTemplate
        title="Blog Post Not Found"
        subtitle="404"
        description="The blog post you're looking for doesn't exist."
        icon={product?.icon}
        heroBgColor="from-gray-50 to-white"
      >
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => router.push('/company/blog')}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            <FaArrowLeft className="w-4 h-4" />
            Back to Blog
          </motion.button>
        </div>
      </ProductPageTemplate>
    )
  }

  return (
    <ProductPageTemplate
      title={blogPost.title}
      subtitle="Blog Post"
      description={blogPost.excerpt}
      icon={product?.icon}
      heroBgColor="from-gray-50 to-white"
    >
      {/* Blog Content Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-navy">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link
              href="/company/blog"
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <FaArrowLeft className="w-4 h-4" />
              <span className="font-medium">Back to Blog</span>
            </Link>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 rounded-xl overflow-hidden shadow-2xl"
          >
            <img
              src={getImageSrc(blogPost.image)}
              alt={blogPost.title}
              className="w-full h-auto object-cover"
            />
          </motion.div>

          {/* Blog Meta Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 flex flex-wrap items-center gap-6 text-sm sm:text-base text-gray-600 dark:text-gray-400"
          >
            <div className="flex items-center gap-2">
              <FaUser className="w-4 h-4" />
              <span className="font-medium">{blogPost.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCalendar className="w-4 h-4" />
              <span>{blogPost.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaClock className="w-4 h-4" />
              <span>{blogPost.readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaTag className="w-4 h-4" />
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-semibold capitalize">
                {blogPost.category}
              </span>
            </div>
          </motion.div>

          {/* Blog Content */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="prose prose-lg dark:prose-invert max-w-none mb-12"
          >
            {blogPost.content.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-base sm:text-lg"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.article>

          {/* Tags Section */}
          {blogPost.tags && blogPost.tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-12 pt-8 border-t border-gray-200 dark:border-gray-700"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-gray-800 dark:text-gray-200">Tags:</span>
                {blogPost.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-800 dark:hover:text-blue-200 transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Share Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12 pt-8 border-t border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-4">
              <FaShareAlt className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-semibold text-gray-800 dark:text-gray-200">Share this post:</span>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: blogPost.title,
                        text: blogPost.excerpt,
                        url: window.location.href,
                      })
                    }
                  }}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                >
                  Share
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-12 text-center"
            >
              Related Posts
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                >
                  <Link href={`/company/blog/${post.id}`}>
                    <div className="relative w-full h-48 overflow-hidden">
                      <img
                        src={getImageSrc(post.image)}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-semibold capitalize mb-3">
                        {post.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                        <span className="flex items-center gap-1">
                          <FaCalendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaClock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </ProductPageTemplate>
  )
}

