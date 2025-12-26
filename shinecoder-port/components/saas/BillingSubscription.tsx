'use client'

import { motion } from 'framer-motion'

// Import billing images
import BillingImage1 from '@/assets/saas/billing.png'
import BillingImage2 from '@/assets/saas/Subscription.png'

const getImageSrc = (src: any): string => {
    if (typeof src === 'string') return src
    if (src?.src) return src.src
    if (src?.default) return src.default
    return ''
}

export function BillingSubscription() {
    const features = [
        'Monthly / Yearly subscriptions',
        'Trial plans',
        'Invoice generation',
        'Payment gateway integration',
    ]

    return (
        <motion.section
            className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gray-100"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Billing & Subscription
                </motion.h2>

                <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 items-center">
                    {/* Left Image */}
                    <div className="relative h-56 sm:h-72 md:h-80 flex items-center justify-center overflow-hidden">
                        <img
                            src={getImageSrc(BillingImage1)}
                            alt="Billing & Subscription"
                            className="w-full h-full object-contain"
                        />
                    </div>

                    {/* Middle Features */}
                    <div className="space-y-3 sm:space-y-4">
                        {features.map((feature, index) => {
                            return (
                                <motion.div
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
                                </motion.div>
                            )
                        })}
                    </div>

                    {/* Right Image */}
                    <div className="relative h-56 sm:h-72 md:h-80 flex items-center justify-center overflow-hidden">
                        <img
                            src={getImageSrc(BillingImage2)}
                            alt="Payment Processing"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>
            </div>
        </motion.section>
    )
}

