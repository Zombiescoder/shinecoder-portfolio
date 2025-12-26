'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode
  hover?: boolean
}

export function Card({ children, className, hover = true, ...props }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hover ? { y: -10, scale: 1.02 } : {}}
      className={cn(
        'bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md transition-all',
        hover && 'hover:shadow-xl',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}

