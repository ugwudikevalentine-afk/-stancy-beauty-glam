'use client'

import { useState } from 'react'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminHeader from '@/components/admin/AdminHeader'
import { cn } from '@/lib/utils/cn'

interface AdminLayoutProps {
  children: React.ReactNode
  title: string
}

export default function AdminLayout({
  children,
  title,
}: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#FAF6F1] flex">
      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div
        className={cn(
          'flex-1 flex flex-col',
          'lg:ml-64',
          'min-h-screen'
        )}
      >
        {/* Header */}
        <AdminHeader
          onMenuToggle={() => setSidebarOpen(true)}
          title={title}
        />

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}