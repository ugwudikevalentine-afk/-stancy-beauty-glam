'use client'

import { Menu, LogOut, Bell } from 'lucide-react'
import { logoutAdmin } from '@/lib/actions/auth'
import { cn } from '@/lib/utils/cn'

interface AdminHeaderProps {
  onMenuToggle: () => void
  title: string
}

export default function AdminHeader({
  onMenuToggle,
  title,
}: AdminHeaderProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-10',
        'bg-[#FFFDF9] border-b border-[#E8D5C4]',
        'px-6 py-4',
        'flex items-center justify-between',
        'shadow-stancySm'
      )}
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className={cn(
            'lg:hidden',
            'text-[#3D1F5E]',
            'hover:text-[#C9A84C]',
            'transition-colors duration-200'
          )}
          aria-label="Toggle sidebar"
        >
          <Menu size={22} />
        </button>

        <h1
          className={cn(
            'font-display font-light text-2xl',
            'text-[#3D1F5E]'
          )}
        >
          {title}
        </h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Logout */}
        <form action={logoutAdmin}>
          <button
            type="submit"
            className={cn(
              'flex items-center gap-2',
              'px-4 py-2 rounded-btn',
              'font-body text-xs tracking-wide uppercase',
              'text-[#3D1F5E] border border-[#E8D5C4]',
              'hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
              'hover:border-[#3D1F5E]',
              'transition-all duration-200'
            )}
          >
            <LogOut size={14} />
            Logout
          </button>
        </form>
      </div>
    </header>
  )
}