'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Sidebar from '@/components/layout/Sidebar'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import TopBar from '@/components/layout/Topbar'

export default function AdminDashboard() {
  const router = useRouter()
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
      bg: 'bg-blue-50',
      color: 'text-blue-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
      )
    },
    {
      label: 'TOTAL EVENTS',
      value: stats?.events,
      href: '/admin/events',
      bg: 'bg-orange-50',
      color: 'text-orange-500',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
      )
    },
    {
      label: 'TOTAL GIFTS',
      value: stats?.gifts,
      href: '/admin/events',
      bg: 'bg-pink-50',
      color: 'text-pink-500',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18"/>
        </svg>
      )
    },
    {
      label: 'TOTAL RESERVATIONS',
      value: stats?.reservations,
      href: '/admin/reservations',
      bg: 'bg-green-50',
      color: 'text-green-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
        </svg>
      )
    }
  ]

  return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">

            <TopBar title="Admin Dashboard" />
 
        {/*<div className="bg-white border-b border-[#EEF1F6] px-10 py-6">
          <h1 className="text-[28px] font-bold text-[#111827] tracking-tight">Admin Dashboard</h1>
          <p className="text-[14px] text-[#98A2B3] mt-1">Overview of the entire platform.</p>
        </div> */}

        <main className="flex-1 p-10">
          <div className="grid grid-cols-4 gap-5 mb-10">
            {statCards.map(card => (
              <Link key={card.label} href={card.href}>
                <div className="bg-white rounded-[28px] border border-[#EEF1F6] p-6 flex items-start justify-between hover:shadow-[0_4px_12px_rgba(16,24,40,0.06)] transition-all cursor-pointer">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#98A2B3] font-semibold mb-3">{card.label}</p>
                    <p className="text-[42px] leading-none font-semibold tracking-tight text-[#111827]">
                      {loading ? '—' : card.value}
                    </p>
                  </div>
                  <div className={`w-12 h-12 ${card.bg} ${card.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    {card.icon}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Quick links */}
          <div className="grid grid-cols-3 gap-5">
            {[
              { label: 'Manage Users', desc: 'View and delete users', href: '/admin/users', color: 'bg-blue-50 text-blue-600' },
              { label: 'Manage Events', desc: 'View and delete events', href: '/admin/events', color: 'bg-orange-50 text-orange-500' },
              { label: 'View Reservations', desc: 'All gift reservations', href: '/admin/reservations', color: 'bg-green-50 text-green-600' },
            ].map(item => (
              <Link key={item.label} href={item.href}>
                <div className="bg-white border border-[#EEF1F6] rounded-2xl p-5 hover:border-[#2563FF]/20 hover:shadow-sm transition-all cursor-pointer">
                  <p className="text-sm font-bold text-[#111827] mb-1">{item.label}</p>
                  <p className="text-xs text-[#98A2B3]">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}