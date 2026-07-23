'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface GhostButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  className?: string
  showArrow?: boolean
  theme?: 'light' | 'dark'
}

export default function GhostButton({
  children,
  onClick,
  href,
  className,
  showArrow = true,
  theme = 'light',
}: GhostButtonProps) {
  const baseStyles = cn(
    'inline-flex items-center gap-2',
    'font-body text-sm tracking-widest uppercase',
    'transition-all duration-300',
    'group',
    theme === 'light'
      ? 'text-[#2C2C2C] hover:text-[#C9A84C]'
      : 'text-[#FAF6F1] hover:text-[#C9A84C]',
    className
  )

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseStyles}
        whileTap={{ scale: 0.97 }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      className={baseStyles}
      whileTap={{ scale: 0.97 }}
    >
      {content}
    </motion.button>
  )
}