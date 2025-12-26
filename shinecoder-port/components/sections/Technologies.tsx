'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import techDotnet from '@/assets/home/Tech/tech-dotnet.png'
import techAngular from '@/assets/home/Tech/tech-anguler.png'
import techSql from '@/assets/home/Tech/tech-sql.png'
import techReact from '@/assets/home/Tech/tech-react.png'
import techPostgres from '@/assets/home/Tech/tech-postgress.png'
import techNode from '@/assets/home/Tech/tech-node.png'

const technologies = [
  { name: '.NET Core', image: techDotnet },
  { name: 'Angular', image: techAngular },
  { name: 'SQL Server', image: techSql },
  { name: 'React', image: techReact },
  { name: 'PostgreSQL', image: techPostgres },
  { name: 'Node.js', image: techNode },
]

const CARD_WIDTH = 160
const CARD_GAP = 24
const TOTAL_CARD_WIDTH = CARD_WIDTH + CARD_GAP

export function Technologies() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [translateX, setTranslateX] = useState(0)

  useEffect(() => {
    // Calculate initial position to center the first card
    const calculateTranslateX = () => {
      if (typeof window === 'undefined') return 0
      const screenWidth = window.innerWidth
      const centerOffset = screenWidth / 2 - CARD_WIDTH / 2
      // Position to center the middle set's first card
      const middleSetStart = technologies.length * TOTAL_CARD_WIDTH
      return centerOffset - middleSetStart
    }

    setTranslateX(calculateTranslateX())

    const handleResize = () => {
      setTranslateX(calculateTranslateX())
    }

    window.addEventListener('resize', handleResize)

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % technologies.length
        // Calculate new translateX to center the next card
        const screenWidth = window.innerWidth
        const centerOffset = screenWidth / 2 - CARD_WIDTH / 2
        const middleSetStart = technologies.length * TOTAL_CARD_WIDTH
        const newTranslateX = centerOffset - middleSetStart - (nextIndex * TOTAL_CARD_WIDTH)
        setTranslateX(newTranslateX)
        return nextIndex
      })
    }, 5000) // 5 seconds per slide

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Duplicate technologies for seamless infinite scroll
  const duplicatedTechnologies = [...technologies, ...technologies, ...technologies]

  return (
    <section className="py-20 bg-white dark:bg-gray-900 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-red-500 to-purple-600 bg-clip-text text-transparent">
              TECHNOLOGIES
            </span>{' '}
            <span className="text-gray-900 dark:text-white">WE USE</span>
          </h2>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative w-full overflow-hidden">
          <div className="relative h-[220px] flex items-center">
            <motion.div
              className="flex items-center"
              style={{ gap: `${CARD_GAP}px` }}
              animate={{
                x: translateX,
              }}
              transition={{
                duration: 0.8,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              {duplicatedTechnologies.map((tech, index) => {
                // Check if this card is in the center (middle set + currentIndex)
                const baseIndex = index % technologies.length
                const setIndex = Math.floor(index / technologies.length)
                const isCenter = setIndex === 1 && baseIndex === currentIndex

                return (
                  <motion.div
                    key={`${tech.name}-${index}`}
                    className={cn(
                      'flex-shrink-0 flex flex-col items-center justify-center',
                      'bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg',
                      'transition-shadow duration-300'
                    )}
                    animate={{
                      scale: isCenter ? 1.3 : 0.85,
                      opacity: isCenter ? 1 : 0.6,
                      y: isCenter ? -8 : 0,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: 'easeOut',
                    }}
                    style={{
                      width: `${CARD_WIDTH}px`,
                      height: `${CARD_WIDTH}px`,
                    }}
                  >
                    <div className="relative w-20 h-20 mb-3 flex items-center justify-center">
                      <Image
                        src={tech.image}
                        alt={tech.name}
                        fill
                        className="object-contain"
                        sizes="80px"
                        priority={isCenter}
                      />
                    </div>
                    <span
                      className={cn(
                        'text-sm font-medium text-center',
                        isCenter
                          ? 'text-gray-900 dark:text-white font-semibold'
                          : 'text-gray-600 dark:text-gray-400'
                      )}
                    >
                      {tech.name}
                    </span>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

