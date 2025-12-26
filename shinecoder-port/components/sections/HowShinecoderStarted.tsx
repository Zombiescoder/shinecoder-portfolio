'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/components/providers/ThemeProvider'
import Image from 'next/image'
import ShinecoderStarted from '@/assets/About/Shinecoder-Started.png'

// Helper function to get image source
const getImageSrc = (src: any): string => {
    if (typeof src === 'string') return src
    if (src?.src) return src.src
    if (src?.default) return src.default
    return ''
}

export function HowShinecoderStarted() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <section className={`py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 relative ${isDark ? 'bg-white' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                    {/* Left Side - Illustration */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] flex items-center justify-center order-2 lg:order-1"
                    >
                        <Image
                            src={getImageSrc(ShinecoderStarted)}
                            alt="How Shinecoder Started"
                            fill
                            className="object-contain"
                            priority
                        />
                    </motion.div>

                    {/* Right Side - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6 sm:space-y-8 order-1 lg:order-2"
                    >
                        <div className="space-y-4">
                            <p className={`text-sm sm:text-base font-medium uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                Our History
                            </p>
                            <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${isDark ? 'text-gray-900' : 'text-gray-900'}`}>
                                HOW SHINECODER STARTED
                            </h2>
                            <p className={`text-base sm:text-lg md:text-xl leading-relaxed ${isDark ? 'text-gray-600' : 'text-gray-600'}`}>
                                Shinecoder began with a simple goal: help businesses use technology without complication. What started as a small team has grown into a trusted partner that builds and delivers digital systems used by clients across multiple industries. Throughout our journey, we&apos;ve stayed focused on three core principles: clean UI, strong backend, and strong client support.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

