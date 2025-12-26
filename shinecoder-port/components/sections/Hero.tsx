'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
// Import hero icons
import heroAngular from '@/assets/home/Hero/hero-anguler.png'
import heroReact from '@/assets/home/Hero/hero-react.png'
import heroNode from '@/assets/home/Hero/hero-node.png'
import heroDotnet from '@/assets/home/Hero/hero-dotnet.png'
import heroPostgres from '@/assets/home/Hero/hero-postgress.png'
import heroMongo from '@/assets/home/Hero/hero-mongo.png'
import heroSql from '@/assets/home/Hero/hero-sql.png'
import heroDb from '@/assets/home/Hero/hero-db.png'
// Import stats section assets
import homeAbout from '@/assets/home/home-about.svg'
import mapBackground from '@/assets/home/map.svg'

type XY = { x: number; y: number }

// Technology icons array
const ICONS = [
  { src: heroAngular, alt: 'Angular', name: 'Angular' },
  { src: heroReact, alt: 'React', name: 'React' },
  { src: heroNode, alt: 'Node.js', name: 'Node.js' },
  { src: heroDotnet, alt: '.NET Core', name: '.NET Core' },
  { src: heroPostgres, alt: 'PostgreSQL', name: 'PostgreSQL' },
  { src: heroMongo, alt: 'MongoDB', name: 'MongoDB' },
  { src: heroSql, alt: 'SQL Server', name: 'SQL Server' },
  { src: heroDb, alt: 'Database', name: 'Database' },
]

const ICON_SIZE = 64 // px (w-16 h-16)
const EDGE_PADDING = 24 // keep away from edges

// Helper function to get image source
const getImageSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

// Helper function to get SVG source
const getSvgSrc = (src: any): string => {
  if (typeof src === 'string') return src
  if (src?.src) return src.src
  if (src?.default) return src.default
  return ''
}

export function Hero() {
  // Technologies for animated text
  const technologies = useMemo(
    () => [
      { name: 'REACT JS', gradient: 'from-[#60A5FA] to-[#3B82F6]' },
      { name: 'ANGULAR', gradient: 'from-[#DD0031] to-[#C3002F]' },
      { name: 'NODE.JS', gradient: 'from-[#339933] to-[#68A063]' },
      { name: 'MONGODB', gradient: 'from-[#47A248] to-[#13AA52]' },
      { name: 'POSTGRESQL', gradient: 'from-[#336791] to-[#4A90E2]' },
      { name: 'ASP.NET', gradient: 'from-[#512BD4] to-[#68217A]' },
      { name: 'MS SQL', gradient: 'from-[#CC2927] to-[#A91D22]' },
      { name: 'PYTHON', gradient: 'from-[#3776AB] to-[#FFD43B]' },
      { name: 'DOCKER', gradient: 'from-[#2496ED] to-[#0DB7ED]' },
      { name: 'AWS', gradient: 'from-[#FF9900] to-[#232F3E]' },
    ],
    []
  )

  const [currentTechIndex, setCurrentTechIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(
      () => setCurrentTechIndex((p) => (p + 1) % technologies.length),
      4000
    )
    return () => clearInterval(id)
  }, [technologies.length])

  // Circular arrangement of icons around the central circle
  const sectionRef = useRef<HTMLDivElement>(null)
  const centerCircleRef = useRef<HTMLDivElement>(null)
  const [circularSpots, setCircularSpots] = useState<Array<XY & { icon: number; angle: number }>>([])

  // Create circular arrangement of icons around the central circle
  useEffect(() => {
    const createCircularLayout = () => {
      const section = sectionRef.current
      const centerCircle = centerCircleRef.current
      if (!section || !centerCircle) return

      const sectionRect = section.getBoundingClientRect()
      const circleRect = centerCircle.getBoundingClientRect()

      // Calculate center point of the central circle
      const centerX = circleRect.left + circleRect.width / 2 - sectionRect.left
      const centerY = circleRect.top + circleRect.height / 2 - sectionRect.top

      // Radius for the circle (distance from center to icons) - responsive
      const isMobile = window.innerWidth < 640
      const radius = Math.max(circleRect.width, circleRect.height) / 2 + (isMobile ? 80 : 120)

      // Create circular positions for all icons
      const spots: Array<XY & { icon: number; angle: number }> = []
      ICONS.forEach((_, index) => {
        const angle = (index * 360) / ICONS.length // Distribute evenly around circle
        const radians = (angle * Math.PI) / 180
        const x = centerX + radius * Math.cos(radians) - ICON_SIZE / 2
        const y = centerY + radius * Math.sin(radians) - ICON_SIZE / 2

        // Ensure icons stay within section bounds
        const boundedX = Math.max(
          EDGE_PADDING,
          Math.min(x, sectionRect.width - ICON_SIZE - EDGE_PADDING)
        )
        const boundedY = Math.max(
          EDGE_PADDING,
          Math.min(y, sectionRect.height - ICON_SIZE - EDGE_PADDING)
        )

        spots.push({
          x: boundedX,
          y: boundedY,
          icon: index,
          angle: angle,
        })
      })

      setCircularSpots(spots)
    }

    // Initial layout
    setTimeout(createCircularLayout, 100)

    // Recalculate on resize
    window.addEventListener('resize', createCircularLayout)
    return () => window.removeEventListener('resize', createCircularLayout)
  }, [])

  const currentTech = technologies[currentTechIndex]

  return (
    <>
      {/* Desktop Version - Two Column Layout */}
      <div className="flex lg:flex-row flex-col min-h-screen relative">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-gradient-from/20 via-main-from/10 to-main-to/20" />

        {/* Left Section - Full Height Content */}
        <div className="flex-1 flex items-center justify-center relative z-10">
          <section className="relative min-h-full flex items-center justify-center pt-24 py-4 px-4 w-full">
            <div className="text-left relative z-10 px-4 max-w-4xl mx-auto pointer-events-auto">
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-2 sm:mb-3 text-gray-900 dark:text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Enterprise-Grade{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F72353] to-[#235EAD]">
                  Web Applications
                </span>
              </motion.h1>

              <motion.p
                className="text-xl sm:text-2xl font-bold text-gray-700 dark:text-gray-300 mb-1 sm:mb-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
              >
                Crafted with
              </motion.p>

              <div className="relative h-16 sm:h-20 mb-3 sm:mb-4 flex items-start justify-start">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={currentTechIndex}
                    className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r ${currentTech.gradient}`}
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -40, scale: 0.95 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                  >
                    {currentTech.name}
                  </motion.h1>
                </AnimatePresence>
              </div>

              <motion.p
                className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-4 sm:mb-6 max-w-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Expert Solutions in Modern Web Development. At Shinecoder, we build scalable,
                secure, and production-ready business software tailored for growth. Our portfolio
                showcases a wide range of ERP, CRM, POS, HRMS, and SaaS platforms — each crafted
                using cutting-edge technologies like ASP.NET Core Web API, Angular, React.js,
                Node.js, MS SQL, PostgreSQL, and MongoDB.
              </motion.p>

              <motion.div
                className="flex flex-col gap-4 justify-start items-start"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-[#F72353] to-[#235EAD] text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
                >
                  Our Products
                </motion.button>
              </motion.div>
            </div>
          </section>
        </div>

        {/* Right Section - Circular Hub and Spoke */}
        <section
          ref={sectionRef}
          className="flex-1 relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          {/* CIRCULAR floating icons around the central circle */}
          {circularSpots.map((s, i) => {
            const icon = ICONS[s.icon]
            return (
              <motion.div
                key={`${icon.alt}-${i}`}
                className="absolute w-16 h-16 rounded-full bg-white dark:bg-gray-800 shadow-lg select-none border border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 overflow-hidden"
                style={{
                  left: s.x,
                  top: s.y,
                  zIndex: 1,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [0, 8, -8, 0],
                  y: [0, -5, 5, 0],
                }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15,
                  ease: 'easeOut',
                  x: {
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.3,
                  },
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.2,
                  },
                }}
                whileHover={{
                  scale: 1.2,
                  transition: { duration: 0.3 },
                }}
                aria-hidden="true"
              >
                <img
                  src={getImageSrc(icon.src)}
                  alt={icon.alt}
                  className="w-full h-full object-contain p-2"
                  draggable={false}
                />
              </motion.div>
            )
          })}

          {/* CENTRAL CIRCLE with "Welcome to Shinecoder market" */}
          <div className="relative z-10 flex items-center justify-center">
            <motion.div
              ref={centerCircleRef}
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[22rem] lg:h-[22rem] bg-white dark:bg-gray-800 rounded-full shadow-2xl border-4 border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center p-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              {/* Central content */}
              <div className="text-center">
                <motion.h2
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  Welcome to
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F72353] to-[#235EAD]">
                    Shinecoder market
                  </span>
                </motion.h2>
              </div>
            </motion.div>
          </div>

          {/* Connection lines from center to icons */}
          {circularSpots.map((s, i) => {
            const section = sectionRef.current
            const centerCircle = centerCircleRef.current
            if (!section || !centerCircle) return null

            const sectionRect = section.getBoundingClientRect()
            const circleRect = centerCircle.getBoundingClientRect()

            const centerX = circleRect.left + circleRect.width / 2 - sectionRect.left
            const centerY = circleRect.top + circleRect.height / 2 - sectionRect.top

            const iconX = s.x + ICON_SIZE / 2
            const iconY = s.y + ICON_SIZE / 2

            return (
              <svg
                key={`line-${i}`}
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ zIndex: 0 }}
              >
                <defs>
                  <linearGradient id={`gradient-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F72353" />
                    <stop offset="100%" stopColor="#235EAD" />
                  </linearGradient>
                </defs>
                <motion.line
                  x1={centerX}
                  y1={centerY}
                  x2={iconX}
                  y2={iconY}
                  stroke={`url(#gradient-${i})`}
                  strokeWidth="2"
                  opacity="0.3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: i * 0.1 + 0.5 }}
                />
              </svg>
            )
          })}
        </section>
      </div>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="min-h-[80vh] flex items-center justify-center py-8 sm:py-12 md:py-16 px-4 sm:px-6 relative bg-white dark:bg-gray-900 mt-20"
      >
        {/* World Map Background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-20"
          style={{
            backgroundImage: `url(${getSvgSrc(mapBackground)})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex flex-col md:flex-row gap-8 sm:gap-12 md:gap-16 lg:gap-20 items-center">
            {/* Left Column - Image Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              <div className="relative bg-white dark:bg-gray-800 rounded-xl h-96 sm:h-[28rem] md:h-[32rem] lg:h-[36rem] xl:h-[40rem] shadow-lg overflow-hidden border-b-4 border-r-4 border-b-[#F72353] border-r-[#235EAD]">
                {/* Home About SVG Image */}
                <img
                  src={getSvgSrc(homeAbout)}
                  alt="Business Technology"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>
            </motion.div>

            {/* Right Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="space-y-3 sm:space-y-4 w-full md:w-1/2 md:space-y-5 z-10"
            >
              {/* Main Headline - Static Count */}
              <div>
                <motion.h2
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.6, type: 'spring', stiffness: 200 }}
                  className="font-normal leading-tight"
                >
                  <span className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-9xl 2xl:text-10xl bg-gradient-to-r from-[#F72353] via-purple-500 to-[#235EAD] bg-clip-text text-transparent">
                    27,000+
                  </span>
                </motion.h2>
              </div>

              {/* Subheadline */}
              <h3 className="text-2xl md:text-4xl font-bold text-gray-800 dark:text-white leading-tight">
                Businesses Empowered Globally
              </h3>

              {/* Body Text Paragraphs - Reduced */}
              <div className="space-y-3 sm:space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  Our custom-built ERP, CRM, POS, HRMS, and SaaS solutions have helped thousands of
                  businesses scale efficiently, leaving a strong digital footprint across industries.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  Turning Entrepreneurial Tech Visions into Scalable Realities. We empower startups
                  and enterprises with reliable, modern software.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  )
}
