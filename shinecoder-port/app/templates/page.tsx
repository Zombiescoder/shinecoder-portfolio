'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import Image from 'next/image'
import { useState } from 'react'
import { AskYourQuestion } from '@/components/sections/AskYourQuestion'
import { Testimonials } from '@/components/sections/Testimonials'
import WhyChooseUs from '@/components/sections/WhyChooseUs'

// Import template images
import Frame1 from '@/assets/Templates/Frame 1618878929.png'
import Frame2 from '@/assets/Templates/Frame 1618878930.png'
import Frame3 from '@/assets/Templates/Frame 1618878931.png'
import Frame4 from '@/assets/Templates/Frame 1618878932.png'
import Frame5 from '@/assets/Templates/Frame 1618878933.png'
import Frame6 from '@/assets/Templates/Frame 1618878934.png'
import Group1 from '@/assets/Templates/Group 1321318249.png'
import Group2 from '@/assets/Templates/Group 1321318250.png'
import Rectangle1 from '@/assets/Templates/Rectangle 161124516.png'
import Rectangle2 from '@/assets/Templates/Rectangle 161124517.png'
import Rectangle3 from '@/assets/Templates/Rectangle 161124519.png'
import FashionImage from '@/assets/Templates/Image Container.png'

// Helper function to get image source
const getImageSrc = (src: any): string => {
    if (typeof src === 'string') return src
    if (src?.src) return src.src
    if (src?.default) return src.default
    return ''
}

export default function TemplatesPage() {
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

    const homepageVariations = [
        { image: Frame1, label: 'FASHION' },
        { image: Frame2, label: 'DASHBOARD' },
        { image: Frame3, label: 'BUSINESS' },
        { image: Frame4, label: 'AGENCY' },
        { image: Frame5, label: 'ECOMMERCE' },
        { image: Frame6, label: 'REPORT' },
        { image: Group1, label: 'DASHBOARD' },
        { image: Group2, label: 'BUSINESS' },
        { image: Rectangle1, label: 'AGENCY' },
    ]

    const innerPages = [
        { image: Rectangle1, label: 'ABOUT US' },
        { image: Rectangle2, label: 'DASHBOARD' },
        { image: Rectangle3, label: 'SERVICES' },
        { image: Frame1, label: 'CONTACT US' },
        { image: Frame2, label: 'PRODUCT DETAIL' },
        { image: Frame3, label: 'BLOG' },
        { image: Frame4, label: 'PORTFOLIO' },
        { image: Frame5, label: 'PRICING' },
        { image: Frame6, label: 'TEAM' },
        { image: Group1, label: 'FAQ' },
        { image: Group2, label: 'GALLERY' },
        { image: Rectangle1, label: 'TESTIMONIALS' },
        { image: Rectangle2, label: 'FEATURES' },
        { image: Rectangle3, label: 'SERVICES' },
        { image: Frame1, label: 'CONTACT US' },
        { image: Frame2, label: 'PRODUCT DETAIL' },
        { image: Frame3, label: 'BLOG' },
        { image: Frame4, label: 'PORTFOLIO' },
        { image: Frame5, label: 'PRICING' },
        { image: Frame6, label: 'TEAM' },
        { image: Group1, label: 'FAQ' },
        { image: Group2, label: 'GALLERY' },
        { image: Rectangle1, label: 'TESTIMONIALS' },
        { image: Rectangle2, label: 'FEATURES' },
        { image: Rectangle3, label: 'SERVICES' },
        { image: Frame1, label: 'CONTACT US' },
        { image: Frame2, label: 'PRODUCT DETAIL' },
        { image: Frame3, label: 'BLOG' },
        { image: Frame4, label: 'PORTFOLIO' },
        { image: Frame5, label: 'PRICING' },
        { image: Frame6, label: 'TEAM' },
        { image: Group1, label: 'FAQ' },
        { image: Group2, label: 'GALLERY' },
        { image: Rectangle1, label: 'TESTIMONIALS' },
        { image: Rectangle2, label: 'FEATURES' },
        { image: Rectangle3, label: 'SERVICES' },
    ]

    const faqs = [
        {
            question: 'What is the best way to start an app?',
            answer: 'The best way to start an app is to choose one of our premium templates that matches your industry and customize it according to your needs. Our templates are production-ready and built with clean code.',
        },
        {
            question: 'Can you provide custom solutions?',
            answer: 'Yes, we offer custom development services. Our expert full-stack team can create tailored solutions based on your specific requirements and business needs.',
        },
        {
            question: 'Do you offer mobile app?',
            answer: 'Yes, we provide mobile app templates and development services. Our templates are built for Angular, React, Next.js, Vue.js, Svelte, HTML and more.',
        },
        {
            question: 'Can you provide development services?',
            answer: 'Absolutely! We have an expert full-stack team that can provide complete development services, from design to deployment, ensuring fast delivery and ongoing support.',
        },
    ]

    const whyChoosePoints = [
        {
            number: '01',
            title: 'Tailored Custom Solutions',
            description: 'We provide solutions tailored to your specific business needs and industry requirements.',
        },
        {
            number: '02',
            title: 'Expert Full Stack Team',
            description: 'Our experienced developers use the latest technologies and best practices to deliver high-quality products.',
        },
        {
            number: '03',
            title: 'Fast Delivery & Ongoing Support',
            description: 'We ensure quick turnaround times and provide continuous support to help you succeed.',
        },
        {
            number: '04',
            title: 'Affordable Pricing with Quality',
            description: 'Get premium quality templates and services at competitive prices without compromising on quality.',
        },
    ]

    return (
        <div className="min-h-screen bg-white text-gray-900">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-24 md:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{ backgroundColor: '#F5F5F5' }}>
                {/* Hexagonal Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z' fill='%23000000'/%3E%3C/svg%3E")`,
                            backgroundSize: '100px 100px',
                        }}
                    ></div>
                </div>

                {/* Soft Colorful Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-200/30 via-purple-200/30 to-blue-200/30 pointer-events-none"></div>

                <div className="relative z-10 max-w-7xl mx-auto">
                    {/* Template Screenshots positioned around central content */}
                    <div className="relative min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[800px]">
                        {/* Central Content */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                            <motion.h1
                                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 leading-tight text-center"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <span
                                    style={{
                                        backgroundImage: 'linear-gradient(to right, #A855F7, #EC4899)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    PREMIUM WEBSITE
                                </span>
                                <span
                                    style={{
                                        backgroundImage: 'linear-gradient(to right, #2563EB, #3B82F6)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    {' '}& APP{' '}
                                </span>
                                <span
                                    style={{
                                        backgroundImage: 'linear-gradient(to right, #1E40AF, #1E3A8A)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    TEMPLATES
                                </span>
                                <br />
                                <span className="text-gray-900 block mt-2">FOR EVERY INDUSTRY</span>
                            </motion.h1>

                            <motion.p
                                className="text-base sm:text-lg md:text-xl text-gray-800 mb-6 sm:mb-8 max-w-4xl mx-auto text-center px-4 leading-relaxed font-medium"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Modern, responsive & production-ready templates built with clean UI, fast performance & real-world functionality. Choose from multiple tech stacks like Angular, React, Next.js, Laravel, .NET Core & more.
                            </motion.p>

                            <motion.div
                                className="flex justify-center"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                <button className="px-8 py-3 rounded border border-gray-900 bg-white text-gray-900 font-semibold hover:bg-gray-50 transition-all text-base sm:text-lg">
                                    Browse Templates
                                </button>
                            </motion.div>
                        </div>

                        {/* Template Screenshots positioned around */}
                        {/* Top Left - Mobile App */}
                        <motion.div
                            className="hidden md:block absolute top-0 left-4 md:left-8 w-40 md:w-48 lg:w-56 opacity-80 hover:opacity-100 transition-opacity"
                            initial={{ opacity: 0, x: -50, y: -50 }}
                            animate={{ opacity: 0.8, x: 0, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <div className="relative w-full aspect-[9/16] rounded-lg overflow-hidden shadow-2xl">
                                <Image
                                    src={getImageSrc(Frame1)}
                                    alt="Mobile App Template"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 160px, 224px"
                                />
                            </div>
                        </motion.div>

                        {/* Top Middle - Dashboard */}
                        <motion.div
                            className="hidden sm:block absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4 w-48 md:w-56 lg:w-64 opacity-80 hover:opacity-100 transition-opacity"
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 0.8, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.7 }}
                        >
                            <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden shadow-2xl">
                                <Image
                                    src={getImageSrc(Frame2)}
                                    alt="Dashboard Template"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 192px, 256px"
                                />
                            </div>
                        </motion.div>

                        {/* Top Right - E-commerce */}
                        <motion.div
                            className="hidden md:block absolute top-0 right-4 md:right-8 w-40 md:w-48 lg:w-56 opacity-80 hover:opacity-100 transition-opacity"
                            initial={{ opacity: 0, x: 50, y: -50 }}
                            animate={{ opacity: 0.8, x: 0, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                        >
                            <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden shadow-2xl">
                                <Image
                                    src={getImageSrc(Frame3)}
                                    alt="E-commerce Template"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 160px, 224px"
                                />
                            </div>
                        </motion.div>

                        {/* Bottom Left - Fashion */}
                        <motion.div
                            className="hidden md:block absolute bottom-0 left-4 md:left-8 w-40 md:w-48 lg:w-64 opacity-80 hover:opacity-100 transition-opacity"
                            initial={{ opacity: 0, x: -50, y: 50 }}
                            animate={{ opacity: 0.8, x: 0, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.9 }}
                        >
                            <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden shadow-2xl">
                                <Image
                                    src={getImageSrc(Frame4)}
                                    alt="Fashion Template"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 160px, 256px"
                                />
                            </div>
                        </motion.div>

                        {/* Bottom Right - Hotel Booking */}
                        <motion.div
                            className="hidden md:block absolute bottom-0 right-4 md:right-8 w-40 md:w-48 lg:w-64 opacity-80 hover:opacity-100 transition-opacity"
                            initial={{ opacity: 0, x: 50, y: 50 }}
                            animate={{ opacity: 0.8, x: 0, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.0 }}
                        >
                            <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden shadow-2xl">
                                <Image
                                    src={getImageSrc(Frame5)}
                                    alt="Hotel Booking Template"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 160px, 256px"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 20+ Homepage Variations Section */}
            <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.h2
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            20+ HOMEPAGE VARIATIONS
                        </span>
                    </motion.h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                        {homepageVariations.map((variation, index) => (
                            <motion.div
                                key={index}
                                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                            >
                                <div className="relative w-full aspect-[4/3] bg-white">
                                    <Image
                                        src={getImageSrc(variation.image)}
                                        alt={variation.label}
                                        fill
                                        className="object-contain p-2"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white px-4 py-2 text-sm font-semibold">
                                    {variation.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gradient Separator Section */}
            {/* Gradient Separator Section */}
            <section className="relative py-10 sm:py-12 overflow-hidden">
                <div className="grid lg:grid-cols-2 min-h-[520px] max-w-[1280px] mx-auto">

                    {/* ================= LEFT SIDE ================= */}
                    <div
                        className="relative overflow-hidden"
                        style={{
                            background:
                                "linear-gradient(to bottom, #FCE7F3, #EC4899, #A855F7, #9333EA)",
                        }}
                    >
                        {/* Radiating Lines */}
                        <div className="absolute inset-0 opacity-20">
                            <svg className="w-full h-full" viewBox="0 0 600 800">
                                {Array.from({ length: 8 }).map((_, i) => {
                                    const angle = i * 45 - 90
                                    const x2 = 300 + Math.cos((angle * Math.PI) / 180) * 600
                                    const y2 = 400 + Math.sin((angle * Math.PI) / 180) * 600
                                    return (
                                        <line
                                            key={i}
                                            x1="300"
                                            y1="400"
                                            x2={x2}
                                            y2={y2}
                                            stroke="white"
                                            strokeWidth="2"
                                        />
                                    )
                                })}
                            </svg>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 px-6 sm:px-10 py-10 flex flex-col justify-center h-full">
                            <motion.h2
                                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <span
                                    className="block"
                                    style={{
                                        backgroundImage: "linear-gradient(to right, #FBBF24, #EC4899)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                >
                                    PREMIUM WEBSITE
                                </span>
                                <span className="text-white"> & </span>
                                <span
                                    style={{
                                        backgroundImage: "linear-gradient(to right, #60A5FA, #3B82F6)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                >
                                    APP TEMPLATES
                                </span>
                                <div className="text-white">FOR EVERY INDUSTRY</div>
                            </motion.h2>

                            <motion.p
                                className="text-sm sm:text-base text-white/90 max-w-lg mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                Modern, responsive & production-ready templates built with clean UI,
                                fast performance & real-world functionality.
                            </motion.p>

                            <motion.button
                                className="w-fit px-6 py-2.5 rounded-md border border-white text-white font-semibold bg-white/10 hover:bg-white/20 transition"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                            >
                                Browse Templates
                            </motion.button>
                        </div>

                        {/* Hexagons */}
                        <div className="absolute inset-0 pointer-events-none">
                            {[
                                "top-14 left-8",
                                "top-10 left-1/2 -translate-x-1/2",
                                "top-14 right-8",
                                "top-1/2 right-8 -translate-y-1/2",
                                "bottom-20 right-12",
                                "bottom-16 left-1/2 -translate-x-1/2",
                                "bottom-20 left-12",
                                "top-1/2 left-8 -translate-y-1/2",
                            ].map((pos, i) => (
                                <motion.div
                                    key={i}
                                    className={`absolute ${pos} w-14 h-14 sm:w-16 sm:h-16`}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 + i * 0.1 }}
                                >
                                    <div
                                        className={`w-full h-full flex items-center justify-center ${i % 2 === 0 ? "bg-white" : "bg-black"
                                            }`}
                                        style={{
                                            clipPath:
                                                "polygon(30% 0%,70% 0%,100% 50%,70% 100%,30% 100%,0% 50%)",
                                        }}
                                    >
                                        <div
                                            className={`w-6 h-6 ${i % 2 === 0 ? "bg-blue-500" : "bg-white"
                                                } rounded`}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* ================= RIGHT SIDE ================= */}
                    <div className="relative bg-blue-600 px-6 sm:px-10 py-10 overflow-hidden">
                        <motion.div
                            className="text-white mb-6"
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="text-5xl sm:text-6xl md:text-7xl font-bold">20+</div>
                            <div className="text-xl sm:text-2xl md:text-3xl font-bold">
                                HOMEPAGE TEMPLATES
                            </div>
                        </motion.div>

                        {/* Arrow */}
                        <svg
                            className="w-40 h-20 text-white mb-6"
                            viewBox="0 0 256 128"
                            fill="none"
                        >
                            <path
                                d="M20 100 Q128 20 236 100"
                                stroke="currentColor"
                                strokeWidth="3"
                            />
                            <path
                                d="M220 85 L236 100 L220 115"
                                stroke="currentColor"
                                strokeWidth="3"
                            />
                        </svg>

                        {/* Cards */}
                        <div className="relative h-[420px] sm:h-[480px]">
                            {[Frame1, Frame2, Frame3, Frame4, Frame5].map((img, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute rounded-lg overflow-hidden shadow-xl bg-white"
                                    style={{
                                        width: "200px",
                                        height: "300px",
                                        left: `${i * 12}px`,
                                        top: `${i * 18}px`,
                                        transform: `rotate(${i * -2}deg)`,
                                        zIndex: 10 - i,
                                    }}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    whileHover={{ scale: 1.05, zIndex: 20 }}
                                >
                                    <Image
                                        src={getImageSrc(img)}
                                        alt={`Template ${i + 1}`}
                                        fill
                                        className="object-cover"
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            {/* 36+ Inner Pages Section */}
            <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.h2
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            36+ INNER PAGES
                        </span>
                    </motion.h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                        {innerPages.map((page, index) => (
                            <motion.div
                                key={index}
                                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 0.5 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                            >
                                <div className="relative w-full aspect-[4/3] bg-white">
                                    <Image
                                        src={getImageSrc(page.image)}
                                        alt={page.label}
                                        fill
                                        className="object-contain p-2"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white px-4 py-2 text-sm font-semibold">
                                    {page.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQs Section */}
            <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
                        <motion.div
                            className="relative"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="relative w-full h-96 sm:h-[500px] rounded-lg overflow-hidden shadow-lg">
                                <Image
                                    src={getImageSrc(FashionImage)}
                                    alt="FAQ Section"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-gray-900">
                                Frequently Asked Questions
                            </h2>
                            <div className="space-y-4">
                                {faqs.map((faq, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-lg shadow-md overflow-hidden"
                                    >
                                        <button
                                            className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                                            onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                                        >
                                            <span className="font-semibold text-gray-900">{faq.question}</span>
                                            <span className="text-gray-600">
                                                {expandedFaq === index ? '−' : '+'}
                                            </span>
                                        </button>
                                        {expandedFaq === index && (
                                            <div className="px-6 py-4 bg-gray-50 text-gray-700">
                                                {faq.answer}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>



            <AskYourQuestion />
            <Testimonials />
            <WhyChooseUs />
            <Footer />
        </div>
    )
}

