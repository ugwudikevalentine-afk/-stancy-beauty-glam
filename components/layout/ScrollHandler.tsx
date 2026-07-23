'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export default function ScrollHandler() {
  const pathname = usePathname()
  const isFirstRender = useRef(true)

  useEffect(() => {
    // Check sessionStorage first (handles cross-page navigation)
    const storedTarget = sessionStorage.getItem('scrollTarget')

    if (storedTarget) {
      sessionStorage.removeItem('scrollTarget')
      setTimeout(() => {
        const element = document.getElementById(storedTarget)
        if (element) {
          const navbarHeight = 80
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.scrollY - navbarHeight
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
        }
      }, 300)
      return
    }

    // Only handle hash scrolling if this is NOT a page refresh
    // isFirstRender = true means page just loaded/refreshed
    if (isFirstRender.current) {
      isFirstRender.current = false

      // Check if this is a direct refresh with hash
      // If so, clear the hash and scroll to top
      if (window.location.hash) {
        // Replace URL without hash to prevent auto-scroll on refresh
        window.history.replaceState(
          null,
          '',
          window.location.pathname
        )
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      return
    }

    // Handle hash from navigation (not refresh)
    const hash = window.location.hash
    if (!hash) return

    const targetId = hash.replace('#', '')

    setTimeout(() => {
      const element = document.getElementById(targetId)
      if (element) {
        const navbarHeight = 80
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.scrollY - navbarHeight
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
      }
    }, 300)

  }, [pathname])

  return null
}