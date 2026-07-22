'use client'

import { useState } from 'react'
import { PageTitleProvider } from '@/components/layout/PageTitleContext'
import Sidebar from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/Topbar'
import { C } from '@/lib/theme'

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <PageTitleProvider>
      <div dir="rtl" className="flex min-h-screen" style={{ background: C.cream }}>
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1 flex flex-col min-w-0">
          <TopBar onMenuClick={() => setSidebarOpen(true)} />
          {children}
        </div>
      </div>
    </PageTitleProvider>
  )
}