'use client'

/**
 * IMPORTANT: Before making any color changes, check the global theme colors in:
 * - tailwind.config.js (brand-primary, brand-secondary, brand-accent, brand-dark)
 * - app/globals.css (CSS variables and dark mode colors)
 * 
 * Always use dynamic theme colors instead of hardcoded values:
 * - Use brand-primary, brand-secondary for gradients and accents
 * - Use dark: prefix for dark mode variants
 * - Use bg-white dark:bg-dark-navy or bg-white dark:bg-gray-900 for backgrounds
 */

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useTheme } from '@/components/providers/ThemeProvider'

export interface Testimonial {
  id: number
  quote: string
  content: string
  name: string
  location: string
  avatar?: string
  rating: number
}

const CARD_W = 280 // card width (reduced for mobile)
const GAP = 20 // space between cards (reduced for mobile)
const AUTOPLAY_MS = 5000 // 5 sec

const testimonialsData: Testimonial[] = [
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

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const wrap = (i: number, len: number) => (i + len) % len

  const testimonials = useMemo(() => testimonialsData, [])

  const total = testimonials.length

  // autoplay with hover pause
  const timerRef = useRef<number | null>(null)
  const isHoverRef = useRef(false)
  const next = () => setCurrentIndex((p) => wrap(p + 1, total))
  const prev = () => setCurrentIndex((p) => wrap(p - 1, total))

  useEffect(() => {
    const tick = () => {
      if (!isHoverRef.current) next()
      timerRef.current = window.setTimeout(tick, AUTOPLAY_MS)
    }
    timerRef.current = window.setTimeout(tick, AUTOPLAY_MS)
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [total])

  const goTo = (i: number) => setCurrentIndex(wrap(i, total))

  return (
    <section
      id="testimonials"
      className={`py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 relative ${isDark ? 'bg-gray-900' : 'bg-white'}`}
      aria-labelledby="testimonials-title"
    >
      {/* Background Image - Optional, can be added later */}
      {/* <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `url(${tesmonalbg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      /> */}

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
          <motion.h1
            className="text-4xl md:text-5xl font-normal text-center mb-16"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              WHAT SAY OUR
            </span>
            <span className={`ml-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              CLIENTS
            </span>
          </motion.h1>
        </div>

        {/* Carousel */}
        <div
          className="relative mx-auto max-w-4xl sm:max-w-5xl md:max-w-6xl"
          onMouseEnter={() => (isHoverRef.current = true)}
          onMouseLeave={() => (isHoverRef.current = false)}
        >
          {/* Left Arrow */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-2 sm:left-4 md:left-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 border-purple-500 bg-white text-black hover:bg-gray-100 transition-all duration-300 hover:scale-110 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mx-auto" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-2 sm:right-4 md:right-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 border-purple-500 bg-purple-500 text-white transition-all duration-300 hover:scale-110 hover:bg-purple-600"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mx-auto" />
          </button>

          {/* Cards Rail */}
          <div className="overflow-hidden px-8 sm:px-12 md:px-16 lg:px-[72px] py-4 sm:py-6 md:py-8">
            <motion.div
              className="flex items-center will-change-transform"
              animate={{
                x: `calc(50% - ${CARD_W / 2}px - ${currentIndex * (CARD_W + GAP)}px)`,
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {testimonials.map((t, i) => {
                const isCenter = i === currentIndex
                const isSide = i === wrap(currentIndex - 1, total) || i === wrap(currentIndex + 1, total)

                return (
                  <motion.div
                    key={t.id}
                    initial={false}
                    animate={{
                      scale: isCenter ? 1.1 : isSide ? 0.95 : 0.85,
                      opacity: isCenter ? 1 : isSide ? 0.8 : 0.6,
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative shrink-0 rounded-2xl overflow-hidden shadow-lg ${isDark ? 'bg-gray-800' : 'bg-white'} ${!isCenter ? 'pointer-events-none' : ''}`}
                    style={{
                      width: CARD_W,
                      marginRight: GAP,
                    }}
                  >
                    {/* Profile Image */}
                    <div className={`relative h-32 sm:h-40 md:h-48 ${isDark ? 'bg-gray-700' : 'bg-gray-200'} flex items-center justify-center`}>
                      {/* Avatar Circle */}
                      <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-xl sm:text-2xl md:text-3xl">
                        {t.name.charAt(0)}
                      </div>
                      <div className={`absolute top-2 sm:top-3 md:top-4 right-2 sm:right-3 md:right-4 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-200'} flex items-center justify-center`}>
                        <Quote className={`w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} />
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className={`relative p-4 sm:p-5 md:p-6 ${isCenter ? 'bg-gradient-to-r from-purple-600 to-pink-500' : isDark ? 'bg-gray-800' : 'bg-white'}`}>
                      {/* Stars - only show on center card */}
                      {isCenter && (
                        <div className="flex justify-center mb-3">
                          {Array.from({ length: t.rating }).map((_, s) => (
                            <span key={s} className="text-white text-lg">⭐</span>
                          ))}
                        </div>
                      )}

                      {/* Quote Icon */}
                      <div className={`absolute top-4 right-4 ${isCenter ? 'opacity-30' : 'opacity-20'}`}>
                        <Quote className={`w-8 h-8 ${isCenter ? 'text-white' : isDark ? 'text-gray-400' : 'text-gray-300'}`} />
                      </div>

                      {/* Quote Text */}
                      <blockquote className={`text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 italic ${isCenter ? 'text-white' : isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        &quot;{t.content}&quot;
                      </blockquote>

                      {/* Name and Position */}
                      <div className="text-center">
                        <h4 className={`font-normal text-sm sm:text-base md:text-lg ${isCenter ? 'text-white' : isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                          {t.name}
                        </h4>
                        <p className={`text-xs sm:text-sm ${isCenter ? 'text-white/80' : isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {t.location}
                        </p>
                      </div>

                      {/* Bottom Text - only on center card */}
                      {isCenter && (
                        <div className="absolute bottom-2 right-4">
                          <span className="text-white/40 text-xs">what are they say?</span>
                        </div>
                      )}

                      {/* Testimonial Label */}
                      <div className={`absolute ${isCenter ? 'bottom-2 left-4' : 'top-2 right-4'} px-2 py-1 rounded text-xs ${isDark ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-600'}`}>
                        Testimonial
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${i === currentIndex
                    ? 'bg-purple-500 scale-125'
                    : 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
