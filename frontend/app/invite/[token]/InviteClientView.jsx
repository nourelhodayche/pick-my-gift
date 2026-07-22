'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import { C } from '@/lib/theme'

export default function InviteClientView({ token }) {
  const router = useRouter()

  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [joining, setJoining] = useState(false)
  const [error, setError] = useState('')

  const currentUser = getUser()
  const isAuth = isAuthenticated()

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/api/invitations/${token}`)
        setEvent(res.data)
      } catch {
        setError('رابط الدعوة هذا ماشي صحيح أو صالحيتو سالات.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [token])

  const handleJoin = async () => {
    if (!isAuth) {
      localStorage.setItem('redirectAfterLogin', `/invite/${token}`)
      localStorage.setItem('pendingInvitationToken', token)
      router.push(`/login?redirect=/invite/${token}`)
      return
    }

    setJoining(true)
    try {
      await api.post(`/api/invitations/${token}/join`)
      router.push(`/events/${event.event.id}`)
    } catch (e) {
      if (e.response?.status === 400) {
        router.push(`/events/${event.event.id}`)
      }
    } finally {
      setJoining(false)
    }
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center overflow-hidden" style={{ background: C.cream }}>
        <svg className="animate-spin h-6 w-6" style={{ color: C.garnet }} viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
      </div>
    )
  }

  if (error) {
    return (
      <div dir="rtl" className="h-screen flex items-center justify-center px-4 overflow-hidden" style={{ background: C.cream }}>
        <div className="rounded-2xl p-6 sm:p-8 text-center max-w-sm w-full" style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}>
          <p className="text-sm mb-4" style={{ color: C.muted }}>{error}</p>
          <button onClick={() => router.push('/dashboard')} className="font-semibold text-sm" style={{ color: C.garnet }}>
            دوز للوحة التحكم
          </button>
        </div>
      </div>
    )
  }

  const eventData = event?.event

  const featureCards = [
    {
      color: C.garnet,
      bg: 'rgba(122,30,41,0.08)',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18" />
        </svg>
      ),
      title: 'ليستة مختارة',
      desc: `${eventData?.owner?.name?.split(' ')[0] || 'المنظم'}ختار الهدايا بنفسو. تصفح الليستة باش تلقى الكادو المناسب.`
    },
    {
      color: '#8A6A2E',
      bg: 'rgba(199,154,73,0.18)',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'لائحة المدعوين',
      desc: 'شوف شكون خرين غادي يجي وتفاهم مع الأعضاء الخرين على الهدايا الجماعية.'
    },
    {
      color: C.pine,
      bg: 'rgba(22,51,42,0.1)',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'حجز سهل',
      desc: 'نظام الحجز بضغطة وحدة كيضمن ما تتكررش الهدايا. بسيط وبلا صداع.'
    }
  ]

  return (
    <div dir="rtl" className="h-screen overflow-hidden flex flex-col items-center justify-center px-4 py-3 sm:py-6" style={{ background: `linear-gradient(180deg, ${C.cream}, ${C.creamSoft})` }}>
      {/* Main Card */}
      <div className="rounded-2xl sm:rounded-3xl overflow-hidden w-full max-w-3xl mb-3 sm:mb-4" style={{ background: '#fff', boxShadow: '0 8px 40px rgba(36,28,20,0.12), 0 2px 8px rgba(36,28,20,0.08)' }}>
        <div className="flex flex-col md:flex-row-reverse">
          {/* Image */}
          <div className="w-full md:w-[45%] relative h-[110px] sm:h-[180px] md:h-auto md:min-h-[340px] flex-shrink-0" style={{ background: `linear-gradient(135deg, ${C.creamSoft}, ${C.cream})` }}>
            {eventData?.coverImage ? (
              <img
                src={eventData.coverImage}
                alt={eventData.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center" style={{ background: C.creamSoft }}>
                <svg className="w-8 h-8 sm:w-14 sm:h-14" style={{ color: 'rgba(36,28,20,0.2)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}

            {/* Special Invitation badge */}
            <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3">
              <span
                className="flex items-center gap-1.5 backdrop-blur-sm text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full"
                style={{ background: 'rgba(255,255,255,0.9)', color: C.garnet, boxShadow: '0 2px 8px rgba(36,28,20,0.1)' }}
              >
                <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                <span className="whitespace-nowrap">دعوة خاصة</span>
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-3 sm:p-5 md:p-7 flex flex-col justify-between text-right">
            <div>
              <h1 className="font-arabic text-[16px] sm:text-[20px] md:text-[24px] font-bold leading-tight mb-2 sm:mb-3" style={{ color: C.ink }}>
                {eventData?.title}
              </h1>

              {/* Date & Type */}
              <div className="space-y-1 sm:space-y-1.5 mb-2 sm:mb-3">
                {eventData?.date && (
                  <div className="flex items-center justify-end gap-2 text-[11px] sm:text-[13px]" style={{ color: C.ink }}>
                    <span className="text-right">
                      {new Date(eventData.date).toLocaleDateString('fr-FR', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </span>
                    <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(122,30,41,0.08)' }}>
                      <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                )}
                {eventData?.eventType && (
                  <div className="flex items-center justify-end gap-2 text-[11px] sm:text-[13px]" style={{ color: C.ink }}>
                    <span>{eventData.eventType}</span>
                    <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(122,30,41,0.08)' }}>
                      <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              {eventData?.description && (
                <p className="hidden sm:block text-[12px] sm:text-[13px] leading-relaxed mb-2 sm:mb-3 line-clamp-2" style={{ color: C.muted }}>
                  {eventData.description}
                </p>
              )}

              {/* Location */}
              {eventData?.location && (
                <div className="rounded-xl p-2 sm:p-3 flex items-start justify-end gap-2 sm:gap-3 mb-3 sm:mb-4" style={{ background: C.cream }}>
                  <div className="text-right min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-medium mb-0.5" style={{ color: C.muted }}>المكان</p>
                    <p className="text-[11px] sm:text-[13px] font-semibold break-words line-clamp-1" style={{ color: C.ink }}>{eventData.location}</p>
                  </div>
                  <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(122,30,41,0.08)' }}>
                    <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
              <button
                onClick={handleJoin}
                disabled={joining}
                className="flex-1 flex items-center justify-center gap-2 text-white font-bold py-2 sm:py-2.5 px-4 sm:px-5 rounded-xl sm:rounded-2xl transition-all disabled:opacity-60 text-[12px] sm:text-[13px] order-1"
                style={{ background: C.garnet, boxShadow: '0 8px 20px rgba(122,30,41,0.25)' }}
              >
                {joining ? (
                  <svg className="animate-spin h-3.5 w-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                )}
                <span className="text-center">
                  {joining ? 'كنسجلوك...' : isAuth ? 'ادخل إلى المناسبة وشاهد الهدايا' : 'سجّل الدخول للمتابعة'}
                </span>
              </button>

              <button
                onClick={() => router.push('/dashboard')}
                className="px-4 sm:px-5 py-2 sm:py-2.5 font-semibold rounded-xl sm:rounded-2xl transition-all text-[12px] sm:text-[13px] order-2"
                style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink }}
              >
                رفض
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Feature Cards */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-3xl">
        {featureCards.map((card) => (
          <div key={card.title} className="rounded-xl sm:rounded-2xl p-2 sm:p-4 text-right" style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}>
            <div
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center mb-1 sm:mb-2 mr-0 ml-auto"
              style={{ background: card.bg, color: card.color }}
            >
              {card.icon}
            </div>
            <p className="text-[10px] sm:text-[13px] font-bold mb-0.5 sm:mb-1 leading-tight" style={{ color: C.ink }}>{card.title}</p>
            <p className="hidden sm:block text-[10px] sm:text-[11px] leading-relaxed" style={{ color: C.muted }}>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}