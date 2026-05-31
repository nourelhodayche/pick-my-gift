'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getUser, clearAuth } from '@/lib/auth'

export default function TopBar({ title, children }) {
  const user = getUser()
  const router = useRouter()
  const [showProfile, setShowProfile] = useState(false)
  const [showNotif, setShowNotif] = useState(false)
  const profileRef = useRef(null)
  const notifRef = useRef(null)

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleLogout = () => {
    clearAuth()
    router.push('/login')
  }

  return (
    <header className="h-16 bg-white border-b border-[#EEF1F6] flex items-center justify-between px-8 flex-shrink-0 sticky top-0 z-50">

      {/* Left — Title */}
      <h1 className="text-[17px] font-bold text-[#111827] tracking-tight">{title}</h1>

      {/* Right — Actions */}
      <div className="flex items-center gap-3">
        {children}

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setShowNotif(!showNotif); setShowProfile(false) }}
            className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#F8F9FC] border border-[#EEF1F6] transition-all"
          >
            <svg className="w-[18px] h-[18px] text-[#667085]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
            {/* Badge */}
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>

          {/* Notifications Dropdown */}
          {showNotif && (
            <div className="absolute right-0 top-12 w-80 bg-white border border-[#EEF1F6] rounded-2xl shadow-[0_8px_30px_rgba(16,24,40,0.1)] z-50 overflow-hidden">
              <div className="px-5 py-4 border-b border-[#EEF1F6] flex items-center justify-between">
                <p className="text-sm font-bold text-[#111827]">Notifications</p>
                <span className="text-xs text-[#2563FF] font-semibold cursor-pointer hover:underline">Mark all read</span>
              </div>

              <div className="divide-y divide-[#F2F4F7]">
                {[
                  {
                    icon: '🎁',
                    text: 'Someone reserved a gift from your event',
                    time: '2 min ago',
                    unread: true
                  },
                  {
                    icon: '👋',
                    text: 'A new guest joined your event',
                    time: '1 hour ago',
                    unread: true
                  },
                  {
                    icon: '✅',
                    text: 'Your reservation was confirmed',
                    time: 'Yesterday',
                    unread: false
                  }
                ].map((notif, i) => (
                  <div key={i} className={`flex items-start gap-3 px-5 py-3.5 hover:bg-[#F8F9FC] cursor-pointer transition-colors ${notif.unread ? 'bg-blue-50/30' : ''}`}>
                    <div className="w-8 h-8 rounded-xl bg-[#F2F4F7] flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                      {notif.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] text-[#344054] leading-snug">{notif.text}</p>
                      <p className="text-[11px] text-[#98A2B3] mt-0.5">{notif.time}</p>
                    </div>
                    {notif.unread && (
                      <div className="w-2 h-2 bg-[#2563FF] rounded-full flex-shrink-0 mt-1.5" />
                    )}
                  </div>
                ))}
              </div>

              <div className="px-5 py-3 border-t border-[#EEF1F6] text-center">
                <p className="text-xs text-[#2563FF] font-semibold cursor-pointer hover:underline">View all notifications</p>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotif(false) }}
            className="flex items-center gap-2.5 pl-3 border-l border-[#EEF1F6] hover:opacity-80 transition-opacity"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${user?.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-[#2563FF]'}`}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="text-left">
              <p className="text-[13px] font-semibold text-[#111827] leading-tight">{user?.name?.split(' ')[0]}</p>
              <p className="text-[11px] text-[#98A2B3] leading-tight">{user?.role}</p>
            </div>
            <svg className="w-4 h-4 text-[#98A2B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
            </svg>
          </button>

          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute right-0 top-12 w-56 bg-white border border-[#EEF1F6] rounded-2xl shadow-[0_8px_30px_rgba(16,24,40,0.1)] z-50 overflow-hidden">

              {/* User info */}
              <div className="px-4 py-3.5 border-b border-[#EEF1F6]">
                <p className="text-sm font-bold text-[#111827]">{user?.name}</p>
                <p className="text-xs text-[#98A2B3] truncate">{user?.email}</p>
              </div>

              {/* Links */}
              <div className="py-1.5">
                <Link href="/dashboard"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#344054] hover:bg-[#F8F9FC] transition-colors"
                >
                  <svg className="w-4 h-4 text-[#98A2B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                  </svg>
                  Dashboard
                </Link>

                <Link href="/reservations"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#344054] hover:bg-[#F8F9FC] transition-colors"
                >
                  <svg className="w-4 h-4 text-[#98A2B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
                  </svg>
                  My Reservations
                </Link>

                <Link href="/events/new"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#344054] hover:bg-[#F8F9FC] transition-colors"
                >
                  <svg className="w-4 h-4 text-[#98A2B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v16m8-8H4"/>
                  </svg>
                  Create Event
                </Link>
              </div>

              {/* Logout */}
              <div className="border-t border-[#EEF1F6] py-1.5">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors w-full"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                  </svg>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}