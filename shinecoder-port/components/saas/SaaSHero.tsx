'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function SaaSHero() {
    return (
        <motion.section
            className="relative pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-blue-50 via-purple-50/30 to-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            {/* Background decorative elements */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z' fill='%238B5CF6'/%3E%3C/svg%3E")`,
                        backgroundSize: '120px 120px',
                    }}
                ></div>
            </div>
            <div className="relative z-10 max-w-6xl mx-auto text-center">
                <motion.h1
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 bg-clip-text text-transparent">
                        LAUNCH YOUR SAAS
                    </span>
                    <br />
                    <span className="text-gray-900">WITH SPEED AND CONFIDENCE</span>
                </motion.h1>

                <motion.p
                    className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    A modern, scalable SaaS system that supports multiple businesses, unlimited vendors and seamless onboarding. Built for CRMs, POS systems, hotel apps, retail apps and industry-specific platforms.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <Link href="#live-demo">
                        <button className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-semibold text-base sm:text-lg hover:bg-blue-50 transition-all hover:shadow-lg flex items-center justify-center gap-2 group">
                            Live Demo
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                    <Link href="#modules">
                        <button className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-blue-600 text-white rounded-lg font-semibold text-base sm:text-lg hover:bg-blue-700 transition-all hover:shadow-lg flex items-center justify-center gap-2 group">
                            Explore Modules
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </motion.div>
            </div>
        </motion.section>
    )
}

