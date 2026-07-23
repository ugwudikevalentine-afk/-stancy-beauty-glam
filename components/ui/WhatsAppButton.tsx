'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface WhatsAppButtonProps {
  url: string
  children?: React.ReactNode
  className?: string
  fullWidth?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function WhatsAppButton({
  url,
  children = 'Order via WhatsApp',
  className,
  fullWidth = false,
  size = 'md',
}: WhatsAppButtonProps) {
  const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-8 py-3 text-sm',
    lg: 'px-10 py-4 text-base',
  }

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'rounded-btn font-body tracking-widest uppercase',
        'bg-[#25D366] text-white',
        'transition-all duration-300',
        'hover:bg-[#20BA5A] hover:shadow-lg hover:-translate-y-0.5',
        sizeStyles[size],
        fullWidth && 'w-full',
        className
      )}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <MessageCircle size={size === 'sm' ? 14 : 18} />
      {children}
    </motion.a>
  )
}