'use client'

import { motion } from 'framer-motion'

// Import Core System illustration
import CoreSystemIllustration from '@/assets/saas/Core-System.png'

// Helper function to get image source
const getImageSrc = (src: any): string => {
    if (typeof src === 'string') return src
    if (src?.src) return src.src
    if (src?.default) return src.default
    return ''
}

export function CoreSystem() {
    const features = [
        'Multi-tenant architecture',
        'Unlimited businesses and vendors',
        'Role-based access control',
        'Auto-updates for all tenants',
        'Secure login + authentication',
        'Admin + Sub-admin dashboards',
    ]

    return (
        <motion.section
            className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-blue-50/30"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Content Side - Left */}
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 sm:mb-8">
                            Core System
                        </h2>

                        {/* Features List */}
                        <ul className="space-y-3 sm:space-y-4">
                            {features.map((feature, index) => {
                                return (
                                    <motion.li
                                        key={index}
                                        className="flex items-start gap-3"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                    >
                                        <span className="text-blue-600 text-lg flex-shrink-0 mt-0.5">•</span>
                                        <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                                            {feature}
                                        </span>
                                    </motion.li>
                                )
                            })}
                        </ul>
                    </div>

                    {/* Illustration Side - Right */}
                    <div className="relative h-64 sm:h-80 md:h-96 lg:h-[450px] flex items-center justify-center overflow-hidden">
                        <img
                            src={getImageSrc(CoreSystemIllustration)}
                            alt="Core System"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </motion.div>
            </div>
        </motion.section>
    )
}

