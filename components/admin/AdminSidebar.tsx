'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  ShoppingBag,
  BookOpen,
  Star,
  Layers,
  Sparkles,
  Gift,
  Image,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface AdminSidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  {
    label: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    label: 'Products',
    href: '/admin/products',
    icon: ShoppingBag,
  },
  {
    label: 'Journal',
    href: '/admin/journal',
    icon: BookOpen,
  },
  {
    label: 'Stories',
    href: '/admin/stories',
    icon: Star,
  },
  {
    label: 'Featured',
    href: '/admin/featured',
    icon: Layers,
  },
  {
    label: 'STANCY Edit',
    href: '/admin/edit',
    icon: Sparkles,
  },
  {
    label: 'Recommends',
    href: '/admin/recommends',
    icon: Gift,
  },
  {
    label: 'Banners',
    href: '/admin/banners',
    icon: Image,
  },
]

export default function AdminSidebar({
  isOpen,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-30 h-full w-64',
          'bg-[#3D1F5E] flex flex-col',
          'transition-transform duration-300',
          'lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            'flex items-center justify-between',
            'px-6 py-5',
            'border-b border-[#FAF6F1]/10'
          )}
        >
          <div className="flex flex-col">
            <span className="font-display text-xl text-[#FAF6F1]">
              STANCY
            </span>
            <span className="font-body text-xs text-[#C9A84C] tracking-widest">
              Admin Panel
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-[#FAF6F1]/60 hover:text-[#FAF6F1]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3',
                    'px-4 py-3 rounded-btn',
                    'font-body text-sm',
                    'transition-all duration-200',
                    isActive
                      ? 'bg-[#C9A84C] text-[#3D1F5E] font-medium'
                      : 'text-[#FAF6F1]/70 hover:bg-[#FAF6F1]/10 hover:text-[#FAF6F1]'
                  )}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Footer */}
        <div
          className={cn(
            'px-6 py-4',
            'border-t border-[#FAF6F1]/10'
          )}
        >
          <p className="font-body text-xs text-[#FAF6F1]/40 text-center">
            STANCY's Beauty Glam © {new Date().getFullYear()}
          </p>
        </div>
      </aside>
    </>
  )
}