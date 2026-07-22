'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { clearAuth, getUser } from '@/lib/auth'
import { C } from '@/lib/theme'

const navItems = [
  {
    label: 'لوحة التحكم',
    href: '/dashboard',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
      </svg>
    )
  },
  {
    label: 'مناسباتي',
    href: '/events/mine',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    )
  },
  {
    label: ' أنشئ مناسبة',
    href: '/events/new',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v16m8-8H4"/>
      </svg>
    )
  },
  {
    label: 'الحجوزات ',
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
    label: 'لوحة التحكم',
    href: '/admin',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
      </svg>
    )
  },
  {
    label: 'المستخدمين',
    href: '/admin/users',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    )
  },
  {
    label: 'المناسبات',
    href: '/admin/events',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    )
  },
  {
    label: 'الحجوزات',
    href: '/admin/reservations',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
      </svg>
    )
  },
  {
    label: 'واجهة المستخدم',
    href: '/dashboard',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
      </svg>
    )
  }
]

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    setUser(getUser())
    setMounted(true)
  }, [])

  useEffect(() => {
    if (onClose) onClose()
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const isAdmin = user?.role === 'admin'
  const items = isAdmin ? adminNavItems : navItems

  const handleLogout = (e) => {
    e.preventDefault()
    e.stopPropagation()
    clearAuth()
    window.location.href = '/'
  }

  if (!mounted) {
    return (
      <aside
        className="hidden md:flex w-[220px] min-h-screen flex-col flex-shrink-0"
        style={{ background: C.creamSoft, borderLeft: `1px solid rgba(36,28,20,0.08)` }}
      />
    )
  }

  return (
    <>
      {/* Overlay mobile */}
      <div
        className={`
          md:hidden fixed inset-0 z-40 transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        style={{ background: 'rgba(20,15,10,0.5)' }}
        onClick={onClose}
      />

      <aside
        dir="rtl"
        className={`
          fixed md:static top-0 right-0 h-full md:h-auto md:min-h-screen
          w-[260px] md:w-[220px]
          flex flex-col flex-shrink-0 z-50
          transform transition-transform duration-300 ease-in-out
          overflow-y-auto
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          md:translate-x-0
        `}
        style={{ background: C.creamSoft, borderLeft: `1px solid rgba(36,28,20,0.08)` }}
      >

        {/* Logo + bouton fermer mobile */}
        <div
  className="h-16 px-5 flex items-center justify-between flex-shrink-0"
  style={{ borderBottom: `1px solid rgba(36,28,20,0.08)` }}
>
          <Link href={isAdmin ? '/admin' : '/dashboard'} className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
              style={{ background: C.pine }}
            >
              <img
                src="/gift-removebg.png"
                alt="PickMyGift-logo"
                width={32}
                height={32}
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[18px] font-bold tracking-tight leading-none" style={{ color: C.ink }}>
                مناسبتي
              </span>
              {isAdmin && (
                <span className="font-arabic text-[11px] font-semibold tracking-[0.08em] mt-0.5" style={{ color: C.garnet }}>
                  لوحة الإدارة
                </span>
              )}
            </div>
          </Link>

          <button
            onClick={onClose}
            className="md:hidden p-1"
            style={{ color: C.muted }}
            aria-label="Fermer le menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* User Info — admin badge (cliquable vers /profile) */}
        {isAdmin && (
          <Link
            href="/profile"
            className="px-5 py-3 block transition-colors"
            style={{ borderBottom: `1px solid rgba(36,28,20,0.08)`, background: 'rgba(122,30,41,0.06)' }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(122,30,41,0.12)' }}>
                <span className="text-xs font-bold" style={{ color: C.garnet }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-[12px] font-semibold truncate" style={{ color: C.ink }}>{user?.name}</p>
                <p className="font-arabic text-[11px] font-bold" style={{ color: C.garnet }}>مسؤول</p>
              </div>
            </div>
          </Link>
        )}

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {items.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                className="font-arabic flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-150"
                style={{
                  background: isActive ? (isAdmin ? 'rgba(122,30,41,0.08)' : 'rgba(122,30,41,0.08)') : 'transparent',
                  color: isActive ? C.garnet : C.muted,
                  fontWeight: isActive ? 700 : 500,
                }}
              >
                <span style={{ color: isActive ? C.garnet : C.muted }}>
                  {item.icon}
                </span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* User Info — normal user (cliquable vers /profile) */}
        {!isAdmin && (
          <div className="p-3" style={{ borderTop: `1px solid rgba(36,28,20,0.08)` }}>
            <Link
              href="/profile"
              className="flex items-center justify-between p-3 rounded-xl transition-colors"
              style={{ border: `1px solid rgba(36,28,20,0.08)`, background: C.cream }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(122,30,41,0.1)' }}>
                  <span className="text-sm font-bold" style={{ color: C.garnet }}>
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="text-[13px] font-semibold truncate" style={{ color: C.ink }}>
                    {user?.name || 'المستخدم'}
                  </p>
                  <p className="text-[11px] truncate" style={{ color: C.muted }}>
                    {user?.email || 'user@email.com'}
                  </p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="p-2 rounded-lg transition-all flex-shrink-0"
                style={{ color: C.muted }}
                title="تسجيل الخروج"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M17 16l4-4m0 0l-4-4m4 4H9m4 5H7a2 2 0 01-2-2V7a2 2 0 012-2h6"
                  />
                </svg>
              </button>
            </Link>
          </div>
        )}

        {/* Logout — admin */}
        {isAdmin && (
          <div className="px-3 py-4" style={{ borderTop: `1px solid rgba(36,28,20,0.08)` }}>
            <button
              onClick={handleLogout}
              className="font-arabic flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-all w-full"
              style={{ color: C.muted }}
            >
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              تسجيل الخروج
            </button>
          </div>
        )}
      </aside>
    </>
  )
}