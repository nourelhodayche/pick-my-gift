'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { clearAuth, getUser } from '@/lib/auth'

const navItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
      </svg>
    )
  },
  {
    label: 'My Events',
    href: '/events/mine',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    )
  },
  {
    label: 'Create Event',
    href: '/events/new',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v16m8-8H4"/>
      </svg>
    )
  },
  {
    label: 'My Reservations',
    href: '/reservations',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
      </svg>
    )
  }
]

const adminNavItems = [
  {
    label: 'Dashboard',
    href: '/admin',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
      </svg>
    )
  },
  {
    label: 'Users',
    href: '/admin/users',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    )
  },
  {
    label: 'Events',
    href: '/admin/events',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    )
  },
  {
    label: 'Reservations',
    href: '/admin/reservations',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
      </svg>
    )
  },
  {
    label: 'User Mode',
    href: '/dashboard',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
      </svg>
    )
  }
]


export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    setUser(getUser())
    setMounted(true)
  }, [])

  const isAdmin = user?.role === 'admin'
  const items = isAdmin ? adminNavItems : navItems

  const handleLogout = () => {
    clearAuth()
    window.location.href = '/login'
  }

  if (!mounted) {
    return <aside className="w-[220px] min-h-screen bg-white border-r border-[#EEF1F6] flex flex-col flex-shrink-0" />
  }

  return (
    <aside className="w-[220px] min-h-screen bg-white border-r border-[#EEF1F6] flex flex-col flex-shrink-0">

      {/* Logo */}
      <div className="px-5 pt-6 pb-5 border-b border-[#EEF1F6]">
        <Link href={isAdmin ? '/admin' : '/dashboard'} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#EEF3FF] flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img
              src="/gift-removebg.png"
              alt="PickMyGift-logo"
              width={32}
              height={32}
              style={{ objectFit: 'contain' }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[18px] font-bold text-[#111827] tracking-tight leading-none">
              PickMyGift
            </span>
            {isAdmin && (
              <span className="text-[10px] font-semibold text-purple-800 tracking-[0.1em] uppercase mt-0.5">
                Admin Panel
              </span>
            )}
          </div>
        </Link>
      </div>

      {/* User Info — admin badge */}
      {isAdmin && (
        <div className="px-5 py-3 border-b border-[#EEF1F6] bg-purple-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-purple-800">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-[#111827] truncate">{user?.name}</p>
              <p className="text-[10px] font-bold text-purple-800">Administrator</p>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {items.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-150 ${
                isActive
                  ? isAdmin
                    ? 'bg-purple-50 text-purple-800 font-semibold'
                    : 'bg-[#EEF3FF] text-[#2563FF] font-semibold'
                  : 'text-[#667085] hover:bg-[#F9FAFB] hover:text-[#111827]'
              }`}
            >
              <span className={isActive ? (isAdmin ? 'text-purple-800' : 'text-[#2563FF]') : 'text-[#98A2B3]'}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* New Event Button — user only
      {!isAdmin && (
        <div className="px-4 pb-4">
          <Link
            href="/events/new"
            className="flex items-center justify-center gap-2 w-full bg-[#2563FF] hover:bg-[#1D4ED8] text-white text-[13.5px] font-semibold py-3 rounded-2xl transition-all shadow-[0_4px_12px_rgba(37,99,255,0.2)]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 4v16m8-8H4"/>
            </svg>
            New Event
          </Link>
        </div>
      )} */}

      {/* User Info — normal user */}
{!isAdmin && (
  <div className="p-3 border-t border-[#EEF1F6]">
    <div className="flex items-center justify-between p-3 rounded-xl border border-[#EEF1F6] bg-white shadow-sm">

      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-full bg-[#EEF3FF] flex items-center justify-center flex-shrink-0">
          <span className="text-[#2563FF] text-sm font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </span>
        </div>

        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#111827] truncate">
            {user?.name || 'User'}
          </p>
          <p className="text-[11px] text-[#98A2B3] truncate">
            {user?.email || 'user@email.com'}
          </p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="p-2 rounded-lg text-[#667085] hover:bg-red-50 hover:text-red-500 transition-all"
        title="Logout"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M17 16l4-4m0 0l-4-4m4 4H9m4 5H7a2 2 0 01-2-2V7a2 2 0 012-2h6"
          />
        </svg>
      </button>

    </div>
  </div>
)}

      {/* Logout — admin */}
      {isAdmin && (
        <div className="px-3 py-4 border-t border-[#EEF1F6]">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium text-[#667085] hover:bg-red-50 hover:text-red-500 transition-all w-full"
          >
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            Logout
          </button>
        </div>
      )}
    </aside>
  )
}