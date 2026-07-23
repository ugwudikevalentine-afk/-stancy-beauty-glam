'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

interface PrimaryButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  fullWidth?: boolean
}

export default function PrimaryButton({
  children,
  onClick,
  href,
  className,
  disabled = false,
  type = 'button',
  fullWidth = false,
}: PrimaryButtonProps) {
  const baseStyles = cn(
    'inline-flex items-center justify-center gap-2',
    'px-8 py-3 rounded-btn',
    'font-body text-sm tracking-widest uppercase',
    'transition-all duration-300',
    'bg-[#3D1F5E] text-[#FAF6F1]',
    'hover:shadow-stancyGold hover:-translate-y-0.5',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'disabled:hover:translate-y-0 disabled:hover:shadow-none',
    fullWidth && 'w-full',
    className
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseStyles}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseStyles}
      whileHover={disabled ? {} : { y: -2 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}