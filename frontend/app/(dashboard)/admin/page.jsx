'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function AdminDashboard() {
  const router = useRouter()
  usePageTitle('Admin Dashboard')
  const user = getUser()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated() || user?.role !== 'admin') {
      router.push('/dashboard')
      return
    }
    const load = async () => {
      try {
        const res = await api.get('/api/admin/stats')
        setStats(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const statCards = [
    {
      label: 'TOTAL USERS',
      value: stats?.users,
      href: '/admin/users',
      accent: 'rgba(37,99,235,0.9)',
      bg: 'rgba(37,99,235,0.08)',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      label: 'TOTAL EVENTS',
      value: stats?.events,
      href: '/admin/events',
      accent: C.garnet,
      bg: 'rgba(122,30,41,0.08)',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: 'TOTAL GIFTS',
      value: stats?.gifts,
      href: '/admin/events',
      accent: 'rgba(219,39,119,0.9)',
      bg: 'rgba(219,39,119,0.08)',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18" />
        </svg>
      ),
    },
    {
      label: 'TOTAL RESERVATIONS',
      value: stats?.reservations,
      href: '/admin/reservations',
      accent: 'rgba(5,150,105,0.9)',
      bg: 'rgba(5,150,105,0.08)',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      ),
    },
  ]

  return (
    <main className="flex-1 p-10" style={{ background: C.cream }}>
      <div className="grid grid-cols-4 gap-5 mb-10">
        {statCards.map((card) => (
          <Link key={card.label} href={card.href}>
            <div
              className="bg-white rounded-[28px] p-6 flex items-start justify-between transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
              style={{
                border: '1px solid rgba(122,30,41,0.08)',
                boxShadow: '0 2px 10px rgba(35,20,15,0.04)',
              }}
            >
              <div>
                <p
                  className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-3"
                  style={{ color: C.muted }}
                >
                  {card.label}
                </p>
                <p className="text-[42px] leading-none font-semibold tracking-tight" style={{ color: C.ink }}>
                  {loading ? '—' : card.value}
                </p>
              </div>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: card.bg, color: card.accent }}
              >
                {card.icon}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-3 gap-5">
        {[
          { label: 'Manage Users', desc: 'View and delete users', href: '/admin/users' },
          { label: 'Manage Events', desc: 'View and delete events', href: '/admin/events' },
          { label: 'View Reservations', desc: 'All gift reservations', href: '/admin/reservations' },
        ].map((item) => (
          <Link key={item.label} href={item.href}>
            <div
              className="bg-white rounded-2xl p-5 transition-all duration-200 cursor-pointer hover:shadow-sm"
              style={{
                border: '1px solid rgba(122,30,41,0.08)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(122,30,41,0.25)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(122,30,41,0.08)')}
            >
              <p className="text-sm font-bold mb-1" style={{ color: C.ink }}>{item.label}</p>
              <p className="text-xs" style={{ color: C.muted }}>{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}