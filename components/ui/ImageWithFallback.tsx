'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils/cn'

interface ImageWithFallbackProps {
  src: string | null | undefined
  alt: string
  fill?: boolean
  width?: number
  height?: number
  className?: string
  priority?: boolean
  objectFit?: 'cover' | 'contain' | 'fill'
}

export default function ImageWithFallback({
  src,
  alt,
  fill = false,
  width,
  height,
  className,
  priority = false,
  objectFit = 'cover',
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false)

  // Placeholder gradient when no image
  const placeholder = (
    <div
      className={cn(
        'w-full h-full',
        'bg-gradient-to-br from-[#E8D5C4] to-[#F2E8E1]',
        'flex items-center justify-center',
        className
      )}
    >
      <span className="editorial-label opacity-40">STANCY</span>
    </div>
  )

  if (!src || error) {
    return placeholder
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className={cn(
          objectFit === 'cover' && 'object-cover',
          objectFit === 'contain' && 'object-contain',
          className
        )}
        onError={() => setError(true)}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 600}
      priority={priority}
      className={cn(
        objectFit === 'cover' && 'object-cover',
        objectFit === 'contain' && 'object-contain',
        className
      )}
      onError={() => setError(true)}
    />
  )
}