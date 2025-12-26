'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { dropdownData, DropdownItem } from './DropdownData'

interface DesktopDropdownProps {
  dropdownKey: string
  isActive: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
}

export function DesktopDropdown({
  dropdownKey,
  isActive,
  onMouseEnter,
  onMouseLeave
}: DesktopDropdownProps) {
  const data = dropdownData[dropdownKey as keyof typeof dropdownData]
  const dropdownRef = useRef<HTMLDivElement>(null)

  if (!data) return null

  const isCompanyDropdown = dropdownKey === 'company'

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          ref={dropdownRef}
          className={cn(
            // ✅ CENTER ALIGN FIX (MAIN CHANGE)
            'absolute top-full mt-3 left-1/2 -translate-x-1/2',

            // Widths
            isCompanyDropdown ? 'w-80' : 'w-[900px]',
            'max-w-[calc(100vw-2rem)]',

            // UI
            'bg-white dark:bg-gray-900 rounded-xl shadow-xl',
            'border border-gray-100 dark:border-gray-800',
            'overflow-hidden z-50'
          )}
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1],
            type: 'spring',
            stiffness: 300,
            damping: 30
          }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <div className="p-4">
            {/* Title */}
            <motion.h3
              className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {data.title}
            </motion.h3>

            {/* Grid */}
            <div
              className={cn(
                'grid gap-3',
                isCompanyDropdown
                  ? 'grid-cols-1'
                  : 'grid-cols-3 gap-x-4 gap-y-3'
              )}
            >
              {data.items.map((item: DropdownItem, idx: number) => {
                const isInternalRoute = item.url.startsWith('/')

                const commonProps = {
                  key: idx,
                  className: cn(
                    'flex flex-row items-start gap-3 p-3 rounded-lg',
                    'hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100',
                    'dark:hover:from-gray-800 dark:hover:to-gray-700',
                    'transition-all duration-300 cursor-pointer group relative overflow-hidden'
                  ),
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.15 + idx * 0.05 },
                  whileHover: { scale: 1.02, y: -2 }
                }

                const Content = (
                  <>
                    {/* Hover BG */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-brand-primary/5 to-brand-secondary/5 opacity-0 group-hover:opacity-100 rounded-lg"
                      transition={{ duration: 0.3 }}
                    />

                    {/* ICON – SAME AS BEFORE */}
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 relative z-10">
                      {item.icon ? (
                        <img
                          src={item.icon}
                          alt={item.title}
                          className="w-10 h-10 object-contain filter drop-shadow-md group-hover:drop-shadow-lg transition-all duration-300"
                          onError={(e) => {
                            const target = e.currentTarget
                            target.style.display = 'none'
                            const fallback = target.nextElementSibling as HTMLElement
                            if (fallback) {
                              fallback.textContent = item.title.charAt(0)
                              fallback.style.display = 'flex'
                            }
                          }}
                        />
                      ) : null}

                      {/* FALLBACK – SAME */}
                      <span
                        className={cn(
                          'w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-medium',
                          item.icon ? 'hidden' : ''
                        )}
                      >
                        {item.title.charAt(0)}
                      </span>
                    </div>

                    {/* TEXT */}
                    <div className="flex-1 relative z-10">
                      <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-brand-primary transition">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </>
                )

                return isInternalRoute ? (
                  <motion.div {...commonProps}>
                    <Link href={item.url} className="flex gap-3 w-full">
                      {Content}
                    </Link>
                  </motion.div>
                ) : (
                  <motion.a {...commonProps} href={item.url} target="_blank">
                    {Content}
                  </motion.a>
                )
              })}
            </div>

            {/* View All Button */}
            {dropdownKey !== 'company' && data.url && (
              <motion.div
                className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Link href={data.url}>
                  <motion.div
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-blue text-white rounded-xl"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View All Products
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </Link>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
