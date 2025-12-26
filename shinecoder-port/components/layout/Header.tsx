'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from '@/components/providers/ThemeProvider'
import { cn } from '@/lib/utils'
import Logo from '@/assets/home/logo.svg'
import { Albert_Sans } from 'next/font/google'
import { FaMoon, FaSun, FaBars, FaTimes, FaChevronRight } from 'react-icons/fa'
import { DesktopDropdown } from './header/DesktopDropdown'
import { MobileDropdown } from './header/MobileDropdown'

const albertSans = Albert_Sans({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700', '800'],
    variable: '--font-albert-sans',
})

interface NavItem {
    label: string
    href: string
    hasDropdown: boolean
    dropdownKey?: string
}

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
    const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(null)
    const { theme, toggleTheme } = useTheme()
    const pathname = usePathname()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navItems: NavItem[] = [
        { label: 'Home', href: '/', hasDropdown: false },
        { label: 'Business Management', href: '/business-management', hasDropdown: true, dropdownKey: 'business' },
        { label: 'SaaS', href: '/saas', hasDropdown: true, dropdownKey: 'saas' },
        { label: 'E-commerce', href: '/ecommerce', hasDropdown: true, dropdownKey: 'ecommerce' },
        { label: 'Templates', href: '/templates', hasDropdown: false },
        { label: 'Hire Developer', href: '/hire-developer', hasDropdown: false },
        { label: 'Company', href: '/company', hasDropdown: true, dropdownKey: 'company' },
    ]

    const handleDropdownEnter = (dropdownKey: string) => {
        setActiveDropdown(dropdownKey)
    }

    const handleDropdownLeave = () => {
        setActiveDropdown(null)
    }

    const toggleMobileDropdown = (dropdownKey: string) => {
        setMobileDropdownOpen(mobileDropdownOpen === dropdownKey ? null : dropdownKey)
    }

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isMobileMenuOpen])

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isScrolled
                    ? 'bg-white/95 dark:bg-dark-navy/95 backdrop-blur-md shadow-lg'
                    : 'bg-transparent'
            )}
        >
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-shrink-0"
                    >
                        <a href="/" className="text-2xl font-bold text-gradient">
                            <img src={Logo} alt="Shinecoder Logo" className="h-8 w-auto" />
                        </a>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <nav className={cn("hidden lg:flex items-center gap-6", albertSans.variable, albertSans.className)} role="navigation" aria-label="Main navigation">
                        {navItems.map((item, index) => {
                            const isActive = pathname === item.href
                            const isRoute = item.href.startsWith('/')

                            if (isRoute && !item.hasDropdown) {
                                return (
                                    <motion.div
                                        key={item.href}
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                    >
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                'relative transition-colors group text-md',
                                                isActive
                                                    ? 'text-brand-primary dark:text-brand-secondary'
                                                    : 'text-gray-700 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-secondary'
                                            )}
                                            style={{ fontFamily: 'var(--font-albert-sans), sans-serif' }}
                                        >
                                            {item.label}
                                            {/* Underline animation */}
                                            <motion.div
                                                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-brand-primary to-brand-secondary"
                                                initial={{ width: isActive ? '100%' : '0%' }}
                                                whileHover={{ width: '100%' }}
                                                transition={{ duration: 0.3 }}
                                            />
                                        </Link>
                                    </motion.div>
                                )
                            } else if (item.hasDropdown && item.dropdownKey) {
                                const dropdownKey = item.dropdownKey
                                const isDropdownActive = activeDropdown === dropdownKey

                                return (
                                    <motion.div
                                        key={item.href}
                                        className="relative"
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        onMouseEnter={() => handleDropdownEnter(dropdownKey)}
                                        onMouseLeave={handleDropdownLeave}
                                    >
                                        <motion.a
                                            href={item.href}
                                            className={cn(
                                                'relative text-gray-700 dark:text-gray-300 text-md hover:text-brand-primary dark:hover:text-brand-secondary transition-colors font-normal group',
                                                isDropdownActive ? 'text-brand-primary dark:text-brand-secondary' : ''
                                            )}
                                            style={{ fontFamily: 'var(--font-albert-sans), sans-serif' }}
                                            whileHover={{ y: -2 }}
                                        >
                                            {item.label}
                                            {/* Underline animation */}
                                            <motion.div
                                                className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-primary to-brand-secondary"
                                                whileHover={{ width: '100%' }}
                                                transition={{ duration: 0.3 }}
                                            />
                                        </motion.a>

                                        {/* Desktop Dropdown */}
                                        <DesktopDropdown
                                            dropdownKey={dropdownKey}
                                            isActive={isDropdownActive}
                                            onMouseEnter={() => handleDropdownEnter(dropdownKey)}
                                            onMouseLeave={handleDropdownLeave}
                                        />
                                    </motion.div>
                                )
                            } else {
                                return (
                                    <motion.a
                                        key={item.href}
                                        href={item.href}
                                        className="relative text-gray-700 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors font-normal group text-sm"
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        whileHover={{ y: -2 }}
                                        style={{ fontFamily: 'var(--font-albert-sans), sans-serif' }}
                                    >
                                        {item.label}
                                        {/* Underline animation */}
                                        <motion.div
                                            className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-primary to-brand-secondary"
                                            whileHover={{ width: '100%' }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </motion.a>
                                )
                            }
                        })}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">


                        {/* Theme Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleTheme}
                            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === 'light' ? <FaMoon className="w-5 h-5" /> : <FaSun className="w-5 h-5" />}
                        </motion.button>

                        {/* Contact Button */}
                        <motion.a
                            href="/contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={cn(
                                "hidden sm:block px-6 py-2 bg-gradient-blue text-white rounded-full font-semibold hover:shadow-lg transition-shadow",
                                albertSans.variable, albertSans.className
                            )}
                            style={{ fontFamily: 'var(--font-albert-sans), sans-serif' }}
                        >
                            Contact Us
                        </motion.a>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 rounded-full bg-gray-100 dark:bg-gray-800"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Drawer */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <>
                            {/* Backdrop Overlay */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                            />

                            {/* Drawer */}
                            <motion.div
                                initial={{ x: '-100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '-100%' }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                className={cn(
                                    "fixed top-0 left-0 h-full w-[75%] max-w-sm bg-white dark:bg-gray-900",
                                    "shadow-2xl z-50 lg:hidden overflow-y-auto",
                                    albertSans.variable, albertSans.className
                                )}
                                style={{ fontFamily: 'var(--font-albert-sans), sans-serif' }}
                            >
                                {/* Drawer Header */}
                                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                                    <a href="/" onClick={() => setIsMobileMenuOpen(false)}>
                                        <img src={Logo} alt="Shinecoder Logo" className="h-8 w-auto" />
                                    </a>
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                        aria-label="Close menu"
                                    >
                                        <FaTimes className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                                    </button>
                                </div>

                                {/* Drawer Content */}
                                <div className="flex flex-col h-[calc(100vh-80px)] overflow-y-auto bg-white dark:bg-gray-900">
                                    <nav className="p-4 space-y-1 flex-1">
                                        {/* Our Products Section */}
                                        <div className="mb-4">
                                            <div className="px-3 py-2 text-xs font-normal text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                Our Products
                                            </div>
                                        </div>

                                        {/* Navigation Items */}
                                        {navItems.map((item, index) => {
                                            const isActive = pathname === item.href
                                            const isRoute = item.href.startsWith('/')

                                            if (isRoute && !item.hasDropdown) {
                                                return (
                                                    <motion.div
                                                        key={item.href}
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                                    >
                                                        <Link
                                                            href={item.href}
                                                            className={cn(
                                                                'flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200',
                                                                isActive
                                                                    ? 'bg-brand-primary/5 text-brand-primary dark:text-brand-secondary border border-brand-primary/20 dark:border-brand-secondary/20'
                                                                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                                            )}
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                        >
                                                            <span className="text-sm font-normal">{item.label}</span>
                                                            {isActive && (
                                                                <motion.div
                                                                    className="w-1.5 h-1.5 bg-brand-primary dark:bg-brand-secondary rounded-full"
                                                                    initial={{ scale: 0 }}
                                                                    animate={{ scale: 1 }}
                                                                    transition={{ delay: 0.2 }}
                                                                />
                                                            )}
                                                        </Link>
                                                    </motion.div>
                                                )
                                            } else if (item.hasDropdown && item.dropdownKey) {
                                                return (
                                                    <MobileDropdown
                                                        key={item.href}
                                                        dropdownKey={item.dropdownKey}
                                                        isOpen={mobileDropdownOpen === item.dropdownKey}
                                                        onToggle={() => toggleMobileDropdown(item.dropdownKey)}
                                                        onItemClick={() => setIsMobileMenuOpen(false)}
                                                    />
                                                )
                                            } else {
                                                return (
                                                    <motion.a
                                                        key={item.href}
                                                        href={item.href}
                                                        className="flex items-center justify-between p-4 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-brand-primary dark:hover:text-brand-secondary transition-all duration-300"
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        <span className="font-normal">{item.label}</span>
                                                    </motion.a>
                                                )
                                            }
                                        })}

                                        {/* Shinecoder Market Section */}
                                        <motion.div
                                            className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.4 }}
                                        >
                                            <Link
                                                href="/market"
                                                className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-6 h-6 rounded bg-gradient-to-r from-brand-primary to-brand-secondary flex items-center justify-center">
                                                        <span className="text-white text-xs font-normal">S</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-sm font-normal text-gray-800 dark:text-gray-200">Shinecoder</span>
                                                        <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-1">market</span>
                                                    </div>
                                                </div>
                                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </Link>
                                        </motion.div>
                                    </nav>

                                    {/* Contact Button */}
                                    <motion.div
                                        className="p-4 border-t border-gray-100 dark:border-gray-700"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        <Link
                                            href="/contact"
                                            className="block w-full px-6 py-3 bg-gradient-blue text-white rounded-full font-semibold text-center hover:shadow-lg transition-shadow"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Contact Us
                                        </Link>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </nav>
        </motion.header>
    )
}

