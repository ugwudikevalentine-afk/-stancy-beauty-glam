'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, MessageCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrolled } from '@/hooks/useScrolled'
import { useMobileMenu } from '@/hooks/useMobileMenu'
import { getGeneralWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'

type NavLinkItem = {
  label: string
  href?: string
  anchor?: string
}

export default function Navigation() {
  const scrolled = useScrolled(80)
  const { isOpen, toggle, close } = useMobileMenu()
  const pathname = usePathname()
  const router = useRouter()
  const whatsappURL = getGeneralWhatsAppURL()

  const isHomepage = pathname === '/'
  const useDarkMode = isHomepage && !scrolled

  const navLinks: NavLinkItem[] = [
    { label: 'Collections', anchor: 'collections' },
    { label: 'Journal', anchor: 'journal' },
    { label: 'Our Story', href: '/our-story' },
    { label: 'Find Us', anchor: 'find-us' },
    { label: 'Contact', anchor: 'contact' },
  ]

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    anchor: string
  ) => {
    e.preventDefault()
    close()

    if (isHomepage) {
      const element = document.getElementById(anchor)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        window.history.pushState(null, '', `/#${anchor}`)
      }
    } else {
      sessionStorage.setItem('scrollTarget', anchor)
      router.push('/')
    }
  }

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50',
          'transition-all duration-500',
          useDarkMode
            ? 'bg-transparent'
            : 'bg-[#FAF6F1]/95 backdrop-blur-md shadow-stancySm'
        )}
      >
        <div className="container flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="relative w-32 h-12">
              <Image
                src="/logo.svg"
                alt="STANCY's Beauty Glam"
                fill
                className={cn(
                  'object-contain object-left',
                  'transition-opacity duration-500',
                  useDarkMode ? 'opacity-0' : 'opacity-100'
                )}
                priority
              />
              <Image
                src="/logo-white.svg"
                alt="STANCY's Beauty Glam"
                fill
                className={cn(
                  'object-contain object-left',
                  'transition-opacity duration-500',
                  useDarkMode ? 'opacity-100' : 'opacity-0'
                )}
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.href) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      'font-body text-xs tracking-widest uppercase',
                      'transition-colors duration-300',
                      useDarkMode
                        ? 'text-[#FAF6F1]/90 hover:text-[#C9A84C]'
                        : 'text-[#2C2C2C] hover:text-[#C9A84C]'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              }

              return (
                <Link
                  key={link.label}
                  href={`/#${link.anchor}`}
                  onClick={(e) => handleNavClick(e, link.anchor!)}
                  className={cn(
                    'font-body text-xs tracking-widest uppercase cursor-pointer',
                    'transition-colors duration-300',
                    useDarkMode
                      ? 'text-[#FAF6F1]/90 hover:text-[#C9A84C]'
                      : 'text-[#2C2C2C] hover:text-[#C9A84C]'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop WhatsApp CTA */}
          <div className="hidden lg:block">
            <Link
              href={whatsappURL}
              target="_blank"
              className={cn(
                'inline-flex items-center gap-2',
                'px-6 py-2 rounded-btn',
                'font-body text-xs tracking-widest uppercase',
                'transition-all duration-300',
                useDarkMode
                  ? 'bg-[#FAF6F1]/20 text-[#FAF6F1] border border-[#FAF6F1]/30 hover:bg-[#C9A84C] hover:text-[#3D1F5E] hover:border-[#C9A84C] backdrop-blur-sm'
                  : 'bg-[#3D1F5E] text-[#FAF6F1] hover:bg-[#C9A84C] hover:text-[#3D1F5E]'
              )}
            >
              <MessageCircle size={14} />
              Chat
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggle}
            className={cn(
              'lg:hidden p-2',
              'transition-colors duration-300',
              useDarkMode ? 'text-[#FAF6F1]' : 'text-[#3D1F5E]'
            )}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#3D1F5E] flex flex-col"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#FAF6F1]/10">
              <div className="relative w-28 h-10">
                <Image
                  src="/logo-white.svg"
                  alt="STANCY's Beauty Glam"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <button
                onClick={close}
                className="text-[#FAF6F1] p-2"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 gap-8 text-center">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08 }}
                >
                  {link.href ? (
                    <Link
                      href={link.href}
                      onClick={close}
                      className="font-display text-3xl font-light text-[#FAF6F1] hover:text-[#C9A84C] transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <Link
                      href={`/#${link.anchor}`}
                      onClick={(e) => handleNavClick(e, link.anchor!)}
                      className="font-display text-3xl font-light text-[#FAF6F1] hover:text-[#C9A84C] transition-colors duration-300 cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.08 }}
                className="mt-4"
              >
                <Link
                  href={whatsappURL}
                  target="_blank"
                  onClick={close}
                  className={cn(
                    'inline-flex items-center gap-2',
                    'bg-[#C9A84C] text-[#3D1F5E]',
                    'px-10 py-4 rounded-btn',
                    'font-body text-sm tracking-widest uppercase',
                    'hover:bg-[#FAF6F1]',
                    'transition-all duration-300'
                  )}
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </Link>
              </motion.div>
            </div>

            <div className="px-6 py-4 border-t border-[#FAF6F1]/10 text-center">
              <p className="font-body text-xs text-[#FAF6F1]/40">
                @StancyBeautyGlam · @StancyNutriBlend
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}