'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

interface SecondaryButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  fullWidth?: boolean
  theme?: 'light' | 'dark'
}

export default function SecondaryButton({
  children,
  onClick,
  href,
  className,
  disabled = false,
  type = 'button',
  fullWidth = false,
  theme = 'light',
}: SecondaryButtonProps) {
  const baseStyles = cn(
    'inline-flex items-center justify-center gap-2',
    'px-8 py-3 rounded-btn',
    'font-body text-sm tracking-widest uppercase',
    'transition-all duration-300',
    'border',
    theme === 'light'
      ? 'border-[#C9A84C] text-[#3D1F5E] hover:bg-[#3D1F5E] hover:text-[#FAF6F1]'
      : 'border-[#C9A84C] text-[#FAF6F1] hover:bg-[#C9A84C] hover:text-[#3D1F5E]',
    'disabled:opacity-50 disabled:cursor-not-allowed',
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