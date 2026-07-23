'use client'

import { useState, useEffect } from 'react'

/**
 * Detects if user has scrolled past a threshold
 * Used by Navigation to switch from transparent to solid
 */
export function useScrolled(threshold: number = 80): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > threshold)
    }

    // Check on mount
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [threshold])

  return scrolled
}