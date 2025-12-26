'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    FaTwitter,
    FaLinkedin,
    FaInstagram,
    FaFacebook,
    FaYoutube,
    FaWhatsapp,
} from 'react-icons/fa'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'
import { CustomButton } from '@/components/ui/CustomButton'

// Import logo
import Logo from '@/assets/home/logo.svg'

// Import product icons
import ScoolexIcon from '@/assets/home/Ourproduct/scoolex.svg'
import DudecrmIcon from '@/assets/home/Ourproduct/Dudecrm.svg'
import DudeHotelIcon from '@/assets/home/Ourproduct/Dude Hotel.svg'
import SmartDhabaIcon from '@/assets/home/Ourproduct/smartdhaba.svg'
import DawaFoxIcon from '@/assets/home/Ourproduct/dawafox.svg'
import BillwalaIcon from '@/assets/home/Ourproduct/Billwala.svg'
import RetailoIcon from '@/assets/home/Ourproduct/Dude.svg'
import KaroDealIcon from '@/assets/home/Ourproduct/karodeal.svg'
import UdanhrIcon from '@/assets/home/Ourproduct/udanhr.svg'

// Helper function to get SVG source
const getSvgSrc = (src: any): string => {
    if (typeof src === 'string') return src
    if (src?.src) return src.src
    if (src?.default) return src.default
    return ''
}

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.45, ease: 'easeOut' as const, delay },
    viewport: { once: true, amount: 0.25 },
})

const listItem = (delay = 0) => ({
    initial: { opacity: 0, x: -12 },
    whileInView: { opacity: 1, x: 0 },
    transition: { duration: 0.3, ease: 'easeOut' as const, delay },
    viewport: { once: true, amount: 0.3 },
})

const floatPulse = {
    animate: {
        y: [0, -6, 0],
        boxShadow: [
            '0 8px 22px rgba(0,0,0,.10)',
            '0 12px 28px rgba(0,0,0,.16)',
            '0 8px 22px rgba(0,0,0,.10)',
        ],
        transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
    },
}

export function Footer() {
    const [formData, setFormData] = useState({ name: '', email: '', isRobot: false })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Newsletter signup:', formData)
    }

    const sitemapLinks = [
        { href: '#home', label: 'Home' },
        { href: '#business-management', label: 'Business Management' },
        { href: '#saas', label: 'SaaS' },
        { href: '#ecommerce', label: 'Ecommerce' },
        { href: '#company', label: 'Company' },
        { href: '#contact', label: 'Contact Us' },
    ]

    const quickLinks = [
        { href: '#blog', label: 'Blog' },
        { href: '#product-update', label: 'Product Update' },
        { href: '#support', label: 'Support' },
        { href: '#legal-info', label: 'Legal Info' },
        { href: '#tech-stack', label: 'Tech Stack' },
        { href: '#our-team', label: 'Our Team' },
        { href: '#testimonials', label: 'Testimonials' },
        { href: '#about-us', label: 'About Us' },
    ]

    const products = [
        { name: 'Scoolex', icon: ScoolexIcon },
        { name: 'Dude CRM', icon: DudecrmIcon },
        { name: 'Dude Hotel', icon: DudeHotelIcon },
        { name: 'Smart Dhaba', icon: SmartDhabaIcon },
        { name: 'Dawa Fox', icon: DawaFoxIcon },
        { name: 'Billwala', icon: BillwalaIcon },
        { name: 'Retailo', icon: RetailoIcon },
        { name: 'Karo Deal', icon: KaroDealIcon },
        { name: 'Udanhr', icon: UdanhrIcon },
    ]

    const socialLinks = [
        { href: '#', label: 'Facebook', icon: <FaFacebook className="w-5 h-5" />, color: 'bg-[#1877F2]' },
        { href: '#', label: 'YouTube', icon: <FaYoutube className="w-5 h-5" />, color: 'bg-[#FF0000]' },
        { href: '#', label: 'LinkedIn', icon: <FaLinkedin className="w-5 h-5" />, color: 'bg-[#0A66C2]' },
        { href: '#', label: 'X', icon: <FaTwitter className="w-5 h-5" />, color: 'bg-black' },
        { href: '#', label: 'Instagram', icon: <FaInstagram className="w-5 h-5" />, color: 'bg-gradient-to-r from-pink-500 to-orange-500' },
    ]

    return (
        <motion.footer
            className="relative overflow-hidden bg-gradient-to-b from-[#F3F7FF] to-[#F2F6FF]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
        >
            {/* Curved pale-blue wave behind the newsletter card */}
            <div className="absolute inset-x-0 top-0 h-[220px] pointer-events-none">
                <svg viewBox="0 0 1440 220" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                        <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#F0F6FF" />
                            <stop offset="100%" stopColor="#EAF2FF" />
                        </linearGradient>
                    </defs>
                    <path d="M0,120 C240,40 480,40 720,120 C960,200 1200,200 1440,120 L1440,220 L0,220 Z" fill="url(#wave)" />
                </svg>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8 pt-8 pb-12">
                {/* Newsletter card */}
                <motion.div
                    {...fadeUp(0.05)}
                    className="mx-auto w-full rounded-3xl bg-white px-6 py-8 shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:px-10 md:py-10"
                >
                    <div className="text-center md:text-left md:flex md:items-center md:justify-between gap-8">
                        <div className="md:max-w-[560px]">
                            <h2 className="text-[22px] md:text-[24px] font-extrabold tracking-[-0.01em] text-[#1E3A8A]">
                                Connect with Us for the Latest Updates
                            </h2>
                            <p className="mt-2 text-[13.5px] leading-6 text-[#6B7280]">
                                We recommended you to subscribe to our newsletter for the latest updates &amp; offers.
                                Drop your email to get daily update about our products.
                            </p>
                        </div>
                        <form onSubmit={handleSubmit} className="mt-6 md:mt-0 w-full max-w-md">
                            <div className="space-y-3">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-[14px] outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#2563EB]"
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-[14px] outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#2563EB]"
                                />
                            </div>
                            <div className="mt-4 flex items-center justify-between">
                                <label className="flex items-center gap-2 text-[12.5px] text-gray-600 select-none">
                                    <input
                                        type="checkbox"
                                        checked={formData.isRobot}
                                        onChange={(e) => setFormData({ ...formData, isRobot: e.target.checked })}
                                        className="h-[14px] w-[14px] rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    I&apos;m not a robot
                                    <span className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded bg-[#2563EB] text-[10px] font-bold text-white">
                                        re
                                    </span>
                                </label>
                                <CustomButton
                                    text="Contact Us"
                                    variant="filled"
                                    size="md"
                                    gradientFrom="#3B82F6"
                                    gradientTo="#8B5CF6"
                                    type="submit"
                                />
                            </div>
                        </form>
                    </div>
                </motion.div>

                {/* Columns */}
                <div className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-5">
                    {/* Logo + Head Office */}
                    <motion.div {...fadeUp(0.1)}>
                        <div className="mb-6 flex items-center gap-3">
                            <img src={getSvgSrc(Logo)} alt="Shinecoder Logo" className="h-8 w-auto" />
                        </div>
                        <h4 className="mb-3 font-bold text-[#1E3A8A]">Head Office</h4>
                        <div className="space-y-2 text-[13.5px] leading-6 text-gray-600">
                            <div className="flex items-center gap-2">
                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E0E7FF]">
                                    <MdPhone className="h-3.5 w-3.5 text-[#22C55E]" />
                                </div>
                                <span>+91 9480555553</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E0E7FF]">
                                    <MdEmail className="h-3.5 w-3.5 text-[#2563EB]" />
                                </div>
                                <span>info@shinecoder.com</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E0E7FF] mt-[2px]">
                                    <MdLocationOn className="h-3.5 w-3.5 text-[#2563EB]" />
                                </div>
                                <span>
                                    Chikkaiah Complex, 2nd Cross Eastern Extension,<br />
                                    Chaluvaiah Park, Nehru Nagar, Mandya – 571401,<br />
                                    Karnataka, India
                                </span>
                            </div>
                        </div>
                        <h4 className="mt-6 mb-3 font-bold text-[#1E3A8A]">Follow Us</h4>
                        <div className="flex gap-2">
                            {socialLinks.map((s, i) => (
                                <motion.a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className={`h-10 w-10 ${s.color} rounded-lg text-white grid place-items-center transition-transform hover:scale-[1.08]`}
                                    initial={{ opacity: 0, scale: 0.85 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.25, delay: 0.15 + i * 0.06 }}
                                    viewport={{ once: true }}
                                >
                                    {s.icon}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Sales Team */}
                    <motion.div {...fadeUp(0.15)}>
                        <h4 className="mb-3 font-bold text-black">SALES TEAM</h4>
                        <div className="space-y-2 text-[13.5px] leading-6 text-gray-600">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E0E7FF]">
                                    <MdPhone className="h-3.5 w-3.5 text-[#22C55E]" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <div className="text-gray-600">+91 9113886802</div>
                                <div className="text-gray-600">+91 9886455507</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div {...fadeUp(0.2)}>
                        <h4 className="mb-3 font-bold text-black">QUICK LINKS</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((l, i) => (
                                <motion.li key={l.href} {...listItem(0.23 + i * 0.05)}>
                                    <a href={l.href} className="text-[14px] text-gray-600 hover:text-[#2563EB]">
                                        {l.label}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Sitemap */}
                    <motion.div {...fadeUp(0.25)}>
                        <h4 className="mb-3 font-bold text-black">SITEMAP</h4>
                        <ul className="space-y-2">
                            {sitemapLinks.map((l, i) => (
                                <motion.li key={l.href} {...listItem(0.28 + i * 0.05)}>
                                    <a href={l.href} className="text-[14px] text-gray-600 hover:text-[#2563EB]">
                                        {l.label}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Our Products */}
                    <motion.div {...fadeUp(0.3)}>
                        <h4 className="mb-3 font-bold text-black">OUR PRODUCTS</h4>
                        <ul className="space-y-2">
                            {products.map((p, i) => (
                                <motion.li
                                    key={p.name}
                                    {...listItem(0.33 + i * 0.04)}
                                    className="flex items-center gap-2"
                                >
                                    <img
                                        src={getSvgSrc(p.icon)}
                                        alt={p.name}
                                        className="h-6 w-6 flex-shrink-0"
                                        onError={(e) => (e.currentTarget.style.display = 'none')}
                                    />
                                    <span className="text-[14px] text-gray-600 hover:text-[#2563EB]">{p.name}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Divider + floating WhatsApp orb + copyright */}
                <motion.div
                    className="relative mt-10 border-t border-[#C7D2FE] pt-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.35, delay: 0.25 }}
                    viewport={{ once: true }}
                >
                    <motion.div
                        className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
                        {...floatPulse}
                    >
                        <div className="grid h-14 w-14 place-items-center rounded-full bg-[#22C55E]">
                            <FaWhatsapp className="h-7 w-7 text-white" />
                        </div>
                    </motion.div>
                    <p className="text-center text-[13.5px] text-gray-600">
                        © 2025 Shinecoder Technologies LLP. All Rights Reserved.
                    </p>
                </motion.div>
            </div>
        </motion.footer>
    )
}
