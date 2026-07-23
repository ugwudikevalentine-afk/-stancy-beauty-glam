'use client'

import { useState, useCallback, useEffect } from 'react'
import type { Product } from '@/types'

/**
 * Controls product modal open/close state
 * Manages which product is currently displayed
 */
export function useProductModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
    }

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const openModal = useCallback((product: Product) => {
    setSelectedProduct(product)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    // Delay clearing product to allow exit animation
    setTimeout(() => setSelectedProduct(null), 300)
  }, [])

  return {
    isOpen,
    selectedProduct,
    openModal,
    close,
  }
}