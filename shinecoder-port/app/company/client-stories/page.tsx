'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FaStar } from 'react-icons/fa'

interface Testimonial {
  id: number
  quote: string
  content: string
  name: string
  location: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "The team understood our needs better than anyone else.",
    content: "Shinecoder built us a custom POS and inventory system that perfectly fits our workflow. The attention to detail and understanding of our business needs was exceptional.",
    name: "Andrew Fetcher",
    location: "Newyork, United States",
    rating: 5,
  },
  {
    id: 2,
    quote: "Our website went from slow to lightning fast.",
    content: "The performance upgrade they delivered was incredible. Our site loads in under 2 seconds now, and our bounce rate dropped significantly. Highly recommend!",
    name: "Bryan Bradfield",
    location: "Cape Town, South Africa",
    rating: 5,
  },
  {
    id: 3,
    quote: "A reliable partner for our ongoing development.",
    content: "We've been working with Shinecoder for over 2 years. They consistently deliver clean code, regular updates, and are always available when we need support.",
    name: "Prajakta Sasane",
    location: "Paris, France",
    rating: 5,
  },
  {
    id: 4,
    quote: "Exceeded our expectations in every way.",
    content: "From initial consultation to final delivery, Shinecoder was professional, responsive, and delivered exactly what we needed. Our SaaS product is now live and performing great.",
    name: "Sarah Johnson",
    location: "London, United Kingdom",
    rating: 5,
  },
  {
    id: 5,
    quote: "Clean code and excellent documentation.",
    content: "The codebase they delivered is well-structured and documented. Our team was able to take over maintenance easily. Great work!",
    name: "Michael Chen",
    location: "Singapore",
    rating: 5,
  },
  {
    id: 6,
    quote: "Transformed our business operations completely.",
    content: "The management system they built streamlined our entire workflow. We've seen a 40% increase in efficiency since implementation.",
    name: "Emma Rodriguez",
    location: "Madrid, Spain",
    rating: 5,
  },
  {
    id: 7,
    quote: "Best investment we made this year.",
    content: "The mobile app they developed for us has received amazing feedback from our users. The UI is beautiful and the performance is flawless.",
    name: "David Kim",
    location: "Seoul, South Korea",
    rating: 5,
  },
  {
    id: 8,
    quote: "Professional team with great communication.",
    content: "Throughout the project, Shinecoder kept us updated every step of the way. They listened to our feedback and implemented changes quickly.",
    name: "Lisa Anderson",
    location: "Toronto, Canada",
    rating: 5,
  },
  {
    id: 9,
    quote: "Delivered on time and within budget.",
    content: "We were impressed by their project management skills. They delivered our complete system on schedule and the quality exceeded our expectations.",
    name: "James Wilson",
    location: "Sydney, Australia",
    rating: 5,
  },
]

export default function ClientStoriesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-navy">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-dark-navy">
        {/* Hexagonal Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z' fill='%23000000'/%3E%3C/svg%3E")`,
              backgroundSize: '100px 100px',
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-6"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                REAL FEEDBACK FROM BUSINESSES
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">
                WE&apos;VE WORKED WITH
              </span>
            </motion.h1>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Our clients trust us with their websites, SaaS products, mobile apps and complete management systems. Here are some of the experiences they&apos;ve shared after working with Shinecoder.
            </motion.p>
          </div>

          {/* CLIENT STORIES Section Title */}
          <motion.div
            className="text-center mb-10 sm:mb-12 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
              CLIENT STORIES
            </h2>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 sm:p-8 border border-gray-100 dark:border-gray-700"
              >
                {/* Quote */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                  &quot;{testimonial.quote}&quot;
                </h3>

                {/* Content */}
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {testimonial.content}
                </p>

                {/* Client Info */}
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3 sm:gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-lg sm:text-xl">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-md">
                    <span className="text-yellow-600 dark:text-yellow-400 font-bold text-sm sm:text-base">
                      5.0
                    </span>
                    <FaStar className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Illustration Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center"
            >
              <div className="w-full h-64 sm:h-80 md:h-96 bg-gradient-to-br from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl sm:text-7xl md:text-8xl mb-4">💬</div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">Your Story Illustration</p>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Your Story Can Be Next
              </h2>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Whether you need a full system, a business website or a UI design refresh, we&apos;re here to help. If you&apos;d like to share your experience working with us, you can reach out at{' '}
                <a
                  href="mailto:info@shinecoder.com"
                  className="text-purple-600 dark:text-purple-400 hover:underline font-semibold"
                >
                  info@shinecoder.com
                </a>
                .
              </p>
              <motion.a
                href="mailto:info@shinecoder.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Connect Now
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
