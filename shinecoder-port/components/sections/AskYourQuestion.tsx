'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/components/providers/ThemeProvider'
import askImage from '@/assets/home/ask.svg'

export function AskYourQuestion() {
  const [question, setQuestion] = useState('')
  const [isVisible, setIsVisible] = useState(true)
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle question submission here
    console.log('Question submitted:', question)
    setQuestion('')
  }

  if (!isVisible) return null

  return (
    <section
      id="askyourquestion"
      className={`max-w-7xl mx-auto py-12 sm:py-16 md:py-20 px-4 sm:px-6 transition-all duration-300 ${isDark
        ? 'bg-gradient-to-b from-gray-900 to-gray-800'
        : 'bg-gradient-to-b from-pink-50/30 via-white to-gray-50'
        }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main content area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12 mb-8 sm:mb-12 md:mb-16">
          {/* Left side - Image */}
          <div className="relative col-span-2">
            <div
              className={`w-full rounded-lg overflow-hidden transition-all duration-300 ${isDark ? 'bg-gray-800' : 'bg-gray-200'
                }`}
            >
              <img
                src={askImage.src || askImage}
                alt="Ask your question"
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Right side - Question Form */}
          <div className="flex items-center justify-center col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl w-full max-w-md relative transition-all duration-300"
            >
              {/* Purple glow effect */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 opacity-30 blur-lg" />

              <div className="relative rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 w-full bg-white transition-all duration-300">
                {/* Purple glow outline */}
                <div className="absolute inset-0 rounded-2xl border-2 border-purple-300/60 shadow-[0_0_20px_rgba(168,85,247,0.3)]" />

                {/* Close button */}
                <button
                  onClick={() => setIsVisible(false)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-200 bg-white shadow-md text-gray-600 hover:bg-gray-50 z-10"
                >
                  <span className="font-normal text-lg">×</span>
                </button>

                {/* Form content */}
                <div className="text-center relative z-0">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-normal mb-1 sm:mb-2 text-gray-900">
                    Ask Your Question!
                  </h3>
                  <p className="text-xs sm:text-sm mb-4 sm:mb-6 text-gray-500">
                    We always waiting for your response
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                    <div>
                      <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Ask..."
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white text-gray-900 placeholder-gray-400 text-sm sm:text-base"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-gradient-to-r from-pink-500 via-red-500 to-blue-600 text-white font-normal py-2 sm:py-3 px-4 sm:px-6 rounded-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg text-sm sm:text-base"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                      SEND
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
