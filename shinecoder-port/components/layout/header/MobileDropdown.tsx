'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { FaChevronRight } from 'react-icons/fa'
import { cn } from '@/lib/utils'
import { dropdownData, DropdownItem } from './DropdownData'

interface MobileDropdownProps {
  dropdownKey: string
  isOpen: boolean
  onToggle: () => void
  onItemClick: () => void
}

export function MobileDropdown({
  dropdownKey,
  isOpen,
  onToggle,
  onItemClick
}: MobileDropdownProps) {
  const data = dropdownData[dropdownKey as keyof typeof dropdownData]

  if (!data) return null

  return (
    <div className="space-y-1">
      {/* Dropdown Header - Clickable */}
      <motion.div
        className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
        onClick={onToggle}
        whileTap={{ scale: 0.98 }}
      >
        <span className="text-sm font-normal text-gray-700 dark:text-gray-300">
          {data.title}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <FaChevronRight className="w-4 h-4 text-gray-400" />
        </motion.div>
      </motion.div>

      {/* Dropdown Items - Animated */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="ml-2 space-y-0.5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {data.items.slice(0, 6).map((item: DropdownItem, idx: number) => {
              const isInternalRoute = item.url.startsWith('/')
              const commonProps = {
                key: idx,
                className: 'flex items-center gap-2.5 px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group',
                initial: { opacity: 0, x: -10 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.1 + idx * 0.05 },
                onClick: onItemClick
              }

              return isInternalRoute ? (
                <motion.div {...commonProps}>
                  <Link href={item.url} className="flex items-center gap-2.5 w-full">
                    <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="w-8 h-8 object-cover filter drop-shadow-md"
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
                      <span
                        className="text-gray-600 dark:text-gray-400 text-xs font-normal"
                        style={{ display: 'none' }}
                      >
                        {item.title.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-normal text-gray-800 dark:text-gray-200 truncate">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ) : (
                <motion.a
                  {...commonProps}
                  href={item.url}
                  rel="noopener noreferrer"
                >
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-8 h-8 object-cover filter drop-shadow-md"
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
                    <span
                      className="text-gray-600 dark:text-gray-400 text-xs font-normal"
                      style={{ display: 'none' }}
                    >
                      {item.title.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-normal text-gray-800 dark:text-gray-200 truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {item.description}
                    </p>
                  </div>
                </motion.a>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
