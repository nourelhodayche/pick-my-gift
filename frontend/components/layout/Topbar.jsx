'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getUser, clearAuth } from '@/lib/auth'
import api from '@/lib/api'

export default function TopBar({ title, children }) {
  const [user, setUser] = useState(null)

useEffect(() => {
  setUser(getUser())
}, [])

  const router = useRouter()
  const [showProfile, setShowProfile] = useState(false)
  const [showNotif, setShowNotif] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [loadingNotif, setLoadingNotif] = useState(false)
  const profileRef = useRef(null)
  const notifRef = useRef(null)

  const unreadCount = notifications.filter(n => !n.read).length

  useEffect(() => {
  const handleClick = (e) => {
    if (profileRef.current && !profileRef.current.contains(e.target)) {
      setShowProfile(false)
    }
    if (notifRef.current && !notifRef.current.contains(e.target)) {
      setShowNotif(false)
    }
  }
  document.addEventListener('click', handleClick)
  return () => document.removeEventListener('click', handleClick)
}, [])

  const fetchNotifications = async () => {
    setLoadingNotif(true)
    try {
      const res = await api.get('/api/notifications')
      setNotifications(res.data)
    } catch {}
    finally { setLoadingNotif(false) }
  }

  const handleToggleNotif = () => {
    const next = !showNotif
    setShowNotif(next)
    setShowProfile(false)
    if (next) fetchNotifications()
  }

  const handleMarkAllRead = async () => {
    try {
      await api.patch('/api/notifications/read-all')
      setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    } catch {}
  }

  const handleMarkRead = async (id) => {
    try {
      await api.patch(`/api/notifications/${id}/read`)
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
    } catch {}
  }

  const handleLogout = () => {
    clearAuth()
    window.location.href = '/login'
  }

  const getNotifIcon = (type) => {
    if (type === 'reservation') return (
      <svg className="w-4 h-4 text-[#2563FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18"/>
      </svg>
    )
    if (type === 'join') return (
      <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
      </svg>
    )
    return (
      <svg className="w-4 h-4 text-[#98A2B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
      </svg>
    )
  }

  const formatTime = (date) => {
    const diff = Date.now() - new Date(date).getTime()
    const min = Math.floor(diff / 60000)
    if (min < 1) return 'Just now'
    if (min < 60) return `${min} min ago`
    const h = Math.floor(min / 60)
    if (h < 24) return `${h}h ago`
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <header className="h-16 bg-white border-b border-[#EEF1F6] flex items-center justify-between px-8 flex-shrink-0 sticky top-0 z-50">

      <h1 className="text-[17px] font-bold text-[#111827] tracking-tight">{title}</h1>

      <div className="flex items-center gap-3">
        {children}

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={handleToggleNotif}
            className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#F8F9FC] border border-[#EEF1F6] transition-all"
          >
            <svg className="w-[18px] h-[18px] text-[#667085]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 top-12 w-80 bg-white border border-[#EEF1F6] rounded-2xl shadow-[0_8px_30px_rgba(16,24,40,0.1)] z-50 overflow-hidden">
              <div className="px-5 py-4 border-b border-[#EEF1F6] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-[#111827]">Notifications</p>
                  {unreadCount > 0 && (
                    <span className="text-xs font-bold text-white bg-red-500 px-1.5 py-0.5 rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button onClick={handleMarkAllRead} className="text-xs text-[#2563FF] font-semibold hover:underline">
                    Mark all read
                  </button>
                )}
              </div>

              <div className="divide-y divide-[#F2F4F7] max-h-72 overflow-y-auto">
                {loadingNotif ? (
                  <div className="py-8 text-center">
                    <svg className="animate-spin h-5 w-5 text-[#2563FF] mx-auto" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="py-10 text-center">
                    <svg className="w-8 h-8 text-[#D0D5DD] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                    </svg>
                    <p className="text-sm text-[#98A2B3]">No notifications yet</p>
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => handleMarkRead(notif.id)}
                      className={`flex items-start gap-3 px-5 py-3.5 hover:bg-[#F8F9FC] cursor-pointer transition-colors ${!notif.read ? 'bg-blue-50/40' : ''}`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${notif.type === 'reservation' ? 'bg-blue-50' : notif.type === 'join' ? 'bg-green-50' : 'bg-[#F2F4F7]'}`}>
                        {getNotifIcon(notif.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] text-[#344054] leading-snug">{notif.message}</p>
                        <p className="text-[11px] text-[#98A2B3] mt-0.5">{formatTime(notif.createdAt)}</p>
                      </div>
                      {!notif.read && <div className="w-2 h-2 bg-[#2563FF] rounded-full flex-shrink-0 mt-1.5" />}
                    </div>
                  ))
                )}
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

          {showProfile && (
            <div className="absolute right-0 top-12 w-56 bg-white border border-[#EEF1F6] rounded-2xl shadow-[0_8px_30px_rgba(16,24,40,0.1)] z-50 overflow-hidden">
              <div className="px-4 py-3.5 border-b border-[#EEF1F6]">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${user?.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-[#2563FF]'}`}>
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#111827] truncate">{user?.name}</p>
                    <p className="text-xs text-[#98A2B3] truncate">{user?.email}</p>
                  </div>
                </div>
              </div>

              <div className="py-1.5">
                <Link
                  href="/profile"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#344054] hover:bg-[#F8F9FC] transition-colors"
                >
                  <svg className="w-4 h-4 text-[#98A2B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  View Profile
                </Link>
              </div>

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