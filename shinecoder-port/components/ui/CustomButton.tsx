'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CustomButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  text: string
  variant?: 'filled' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  gradientFrom?: string
  gradientTo?: string
}

export function CustomButton({
  text,
  variant = 'filled',
  size = 'md',
  gradientFrom,
  gradientTo,
  className,
  ...props
}: CustomButtonProps) {
  const baseStyles = 'font-semibold rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2'

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const gradientStyle = gradientFrom && gradientTo
    ? { background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)` }
    : {}

  const variantStyles = variant === 'filled'
    ? 'text-white hover:shadow-lg'
    : 'border-2 border-current'

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseStyles, variantStyles, sizes[size], className)}
      style={gradientStyle}
      {...props}
    >
      {text}
    </motion.button>
  )
}
