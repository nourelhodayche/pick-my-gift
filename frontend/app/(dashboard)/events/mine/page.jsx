'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api'
import { isAuthenticated } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

const avatarColors = [
  { bg: 'rgba(122,30,41,0.12)', color: C.garnet },
  { bg: 'rgba(199,154,73,0.18)', color: '#8A6A2E' },
  { bg: 'rgba(22,51,42,0.12)', color: C.pine },
  { bg: 'rgba(122,30,41,0.06)', color: C.garnetDark },
  { bg: 'rgba(199,154,73,0.1)', color: C.gold },
]

function GuestAvatars({ attendees, count }) {
  if (!attendees || attendees.length === 0) {
    return <span className="text-xs" style={{ color: C.muted }}>مازال ما كايناش مدعوين</span>
  }
  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-2 space-x-reverse">
        {attendees.slice(0, 3).map((attendee, i) => {
          const c = avatarColors[i % avatarColors.length]
          return (
            <div
              key={attendee.user.id}
              className="relative w-7 h-7 rounded-full border-2 flex items-center justify-center text-[10px] font-bold cursor-default group/avatar"
              style={{ borderColor: '#fff', background: c.bg, color: c.color }}
            >
              {attendee.user.name?.charAt(0).toUpperCase()}
              <div
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-white text-[11px] font-medium rounded-lg whitespace-nowrap opacity-0 group-hover/avatar:opacity-100 transition-opacity pointer-events-none z-10"
                style={{ background: C.ink }}
              >
                {attendee.user.name}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent" style={{ borderTopColor: C.ink }} />
              </div>
            </div>
          )
        })}
      </div>
      {count > 3 && (
        <span className="text-xs font-medium" style={{ color: C.muted }}>+{count - 3} خرين</span>
      )}
      {count > 0 && (
        <span className="text-xs" style={{ color: C.muted }}>{count} مدعو</span>
      )}
    </div>
  )
}

export default function MyEventsPage() {
  const router = useRouter()
  usePageTitle('المناسبات ديالي')
  const [events, setEvents] = useState({ created: [], attending: [] })
  const [loading, setLoading] = useState(true)
  const [showAllCreated, setShowAllCreated] = useState(false)
  const [showAllAttending, setShowAllAttending] = useState(false)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login')
      return
    }
    const load = async () => {
      try {
        const res = await api.get('/api/events/mine')
        setEvents(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const CREATED_LIMIT = 2
  const ATTENDING_LIMIT = 1

  const displayedCreated = showAllCreated ? events.created : events.created.slice(0, CREATED_LIMIT)
  const displayedAttending = showAllAttending ? events.attending : events.attending.slice(0, ATTENDING_LIMIT)

  return (
    <div dir="rtl">
      {/* Header */}
      <div
        className="px-4 md:px-10 py-5 md:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{ background: C.creamSoft, borderBottom: `1px solid rgba(36,28,20,0.08)` }}
      >
        <div>
          <h1 className="font-arabic text-[26px] font-bold tracking-tight" style={{ color: C.ink }}>المناسبات ديالي</h1>
          <p className="text-[14px] mt-1" style={{ color: C.muted }}>جميع المناسبات ديالك ف بلاصة وحدة.</p>
        </div>
        <Link
          href="/events/new"
          className="flex items-center justify-center gap-2 font-arabic text-white text-sm font-semibold px-5 py-3 rounded-2xl transition-all w-full sm:w-auto"
          style={{ background: C.garnet, boxShadow: '0 8px 20px rgba(122,30,41,0.25)' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          مناسبة جديدة
        </Link>
      </div>

      <main className="flex-1 p-4 md:p-10 space-y-8 md:space-y-10">
        {/* Events Created By Me */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 rounded-full" style={{ background: C.garnet }} />
              <h2 className="font-arabic text-[17px] font-bold" style={{ color: C.ink }}>المناسبات لي نظمت</h2>
            </div>
            {events.created.length > 0 && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ color: C.garnet, background: 'rgba(122,30,41,0.08)' }}>
                {events.created.length} نشطة
              </span>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-64 rounded-[24px] animate-pulse" style={{ background: 'rgba(36,28,20,0.06)' }} />
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {displayedCreated.map(event => (
                  <div
                    key={event.id}
                    className="rounded-[24px] overflow-hidden transition-all duration-200 group"
                    style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}
                  >
                    {/* Cover Image */}
                    <div className="h-44 relative overflow-hidden" style={{ background: C.cream }}>
                      {event.coverImage ? (
                        <img src={event.coverImage} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-10 h-10" style={{ color: 'rgba(36,28,20,0.25)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                      <div className="absolute top-3 left-3">
                        <span className="text-white text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: C.garnet }}>
                          منظم
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 text-right">
                      <h3 className="font-bold text-[15px] leading-snug mb-2 transition-colors" style={{ color: C.ink }}>
                        {event.title}
                      </h3>

                      {event.date && (
                        <div className="flex items-center justify-end gap-2 text-xs mb-2" style={{ color: C.muted }}>
                          {new Date(event.date).toLocaleDateString('fr-FR', { month: 'long', day: 'numeric', year: 'numeric' })}
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}

                      {event.location && (
                        <div className="flex items-center justify-end gap-2 text-xs mb-3" style={{ color: C.muted }}>
                          {event.location}
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                      )}

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-3" style={{ borderTop: `1px solid rgba(36,28,20,0.06)` }}>
                        <div className="flex items-center gap-2">
                          <GuestAvatars
                            attendees={event.attendees}
                            count={event._count?.attendees || 0}
                          />
                          <span className="text-xs" style={{ color: C.muted }}>
                            · {event.gifts?.length || 0} كادو
                          </span>
                        </div>
                        <Link
                          href={`/events/${event.id}`}
                          className="text-xs font-semibold hover:underline flex items-center gap-1"
                          style={{ color: C.garnet }}
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                          إدارة المناسبة
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}

                {events.created.length > CREATED_LIMIT && (
                  <button
                    onClick={() => setShowAllCreated(!showAllCreated)}
                    className="rounded-[24px] min-h-[280px] flex flex-col items-center justify-center p-6 transition-all"
                    style={{ background: 'rgba(122,30,41,0.06)', border: `1px dashed rgba(122,30,41,0.3)` }}
                  >
                    <div
                      className="w-12 h-12 rounded-full border-2 flex items-center justify-center mb-4"
                      style={{ borderColor: C.garnet }}
                    >
                      <svg
                        className={`w-6 h-6 transition-transform ${showAllCreated ? 'rotate-180' : ''}`}
                        style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    <p className="font-arabic font-bold text-[16px] text-center mb-2" style={{ color: C.garnet }}>
                      {showAllCreated ? ' عرض أقل' : ' عرض المزيد'}
                    </p>
                    {!showAllCreated && (
                      <p className="text-xs text-center leading-relaxed" style={{ color: C.muted }}>
                        عندك {events.created.length - CREATED_LIMIT} مناسبات خرين
                      </p>
                    )}
                  </button>
                )}

                
              </div>
            </>
          )}
        </div>

        {/* Events I'm Participating In */}
        <div>
          <div className="flex items-start sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-1 h-6 rounded-full flex-shrink-0" style={{ background: C.gold }} />
              <h2 className="font-arabic text-[17px] font-bold" style={{ color: C.ink }}>المناسبات لي مدعو ليها</h2>
            </div>
            {events.attending.length > 0 && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0" style={{ color: '#8A6A2E', background: 'rgba(199,154,73,0.15)' }}>
                {events.attending.length} قريبة
              </span>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[1, 2].map(i => (
                <div key={i} className="h-40 rounded-[24px] animate-pulse" style={{ background: 'rgba(36,28,20,0.06)' }} />
              ))}
            </div>
          ) : events.attending.length === 0 ? (
            <div className="rounded-[24px] p-10 text-center" style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}>
              <p className="text-sm" style={{ color: C.muted }}>مازال ما دخلتيش لشي مناسبة.</p>
              <p className="text-xs mt-1" style={{ color: C.muted }}>قول لصاحبك يشير معاك رابط الدعوة ديالو!</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {displayedAttending.map(event => (
                  <div
                    key={event.id}
                    className="rounded-[24px] overflow-hidden transition-all duration-200 flex flex-col sm:flex-row"
                    style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}
                  >
                    {/* Image */}
                    <div className="w-full h-32 sm:h-auto sm:w-36 flex-shrink-0 relative overflow-hidden" style={{ background: C.cream }}>
                      {event.coverImage ? (
                        <img src={event.coverImage} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-8 h-8" style={{ color: 'rgba(36,28,20,0.25)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 flex flex-col justify-between text-right">
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ background: 'rgba(199,154,73,0.15)', color: '#8A6A2E' }}>
                            مدعو
                          </span>
                          <h3 className="font-bold text-[14px] leading-snug" style={{ color: C.ink }}>{event.title}</h3>
                        </div>

                        {event.date && (
                          <div className="flex items-center justify-end gap-1.5 text-xs mb-1" style={{ color: C.muted }}>
                            {new Date(event.date).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric', year: 'numeric' })}
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        )}

                        {event.location && (
                          <div className="flex items-center justify-end gap-1.5 text-xs" style={{ color: C.muted }}>
                            {event.location}
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3" style={{ borderTop: `1px solid rgba(36,28,20,0.06)` }}>
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: C.pine }}>
                            <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-xs font-semibold" style={{ color: C.pine }}>الحضور مأكد</span>
                        </div>
                        <Link
                          href={`/events/${event.id}`}
                          className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                          style={{ color: C.garnet, background: 'rgba(122,30,41,0.08)' }}
                        >
                          شوف ليستة الكادوات
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}

                {events.attending.length > ATTENDING_LIMIT && (
                  <button
                    onClick={() => setShowAllAttending(!showAllAttending)}
                    className="rounded-[24px] min-h-[140px] flex flex-col items-center justify-center p-6 transition-all"
                    style={{ background: 'rgba(199,154,73,0.1)', border: `1px dashed rgba(199,154,73,0.4)` }}
                  >
                    <div
                      className="w-10 h-10 rounded-full border-2 flex items-center justify-center mb-2"
                      style={{ borderColor: '#8A6A2E' }}
                    >
                      <svg
                        className={`w-5 h-5 transition-transform ${showAllAttending ? 'rotate-180' : ''}`}
                        style={{ color: '#8A6A2E' }} fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    <p className="font-arabic font-bold text-[15px] text-center" style={{ color: '#8A6A2E' }}>
                      {showAllAttending ? ' عرض أقل' : ' عرض المزيد'}
                    </p>
                    {!showAllAttending && (
                      <p className="text-xs text-center mt-1" style={{ color: C.muted }}>
                        عندك {events.attending.length - ATTENDING_LIMIT} مناسبات خرين
                      </p>
                    )}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}