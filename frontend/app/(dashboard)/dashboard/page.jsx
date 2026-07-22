'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'صباح الخير'
  if (hour < 18) return 'مساء الخير'
  return 'مساء الخير'
}

export default function DashboardPage() {
  const router = useRouter()
  usePageTitle('لوحة التحكم')
  const [user, setUser] = useState(null)
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    setUser(getUser())
    setGreeting(getGreeting())
  }, [])

  const [events, setEvents] = useState({ created: [], attending: [] })
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login')
      return
    }
    const loadData = async () => {
      try {
        const [eventsRes, resRes] = await Promise.all([
          api.get('/api/events/mine'),
          api.get('/api/reservations/mine'),
        ])
        setEvents(eventsRes.data)
        setReservations(resRes.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  return (
    <div dir="rtl" style={{ fontFamily: 'var(--font-tajawal), system-ui, sans-serif' }}>
      {/* Header */}
      <div
        className="px-4 md:px-10 py-5 md:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{ background: C.creamSoft, borderBottom: `1px solid rgba(36,28,20,0.08)` }}
      >
        <div>
          <h1 className="font-arabic text-[24px] md:text-[30px] leading-tight font-bold tracking-tight" style={{ color: C.ink }}>
            {greeting}، {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-[13px] md:text-[14px] mt-1 font-medium" style={{ color: C.muted }}>
            هاذي نظرة عامة على النشاط ديالك.
          </p>
        </div>
        <Link
          href="/events/new"
          className="flex items-center justify-center gap-2 font-arabic text-sm font-semibold px-5 py-3 rounded-2xl transition-all w-full sm:w-auto text-white"
          style={{ background: C.garnet, boxShadow: '0 8px 20px rgba(122,30,41,0.25)' }}
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          مناسبة جديدة
        </Link>
      </div>

      <main className="flex-1 p-4 md:p-10 space-y-6 md:space-y-8">

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {[
            {
              label: 'مجموع المناسبات المنظمة',
              value: events.created.length,
              sub: 'مناسبات لي نظمتي',
              href: '/events/mine',
              color: C.garnet,
              bg: 'rgba(122,30,41,0.08)',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              ),
            },
            {
              label: 'الكادوات المحجوزة',
              value: reservations.length,
              sub: 'كادوات لي حجزتي',
              href: '/reservations',
              color: C.pine,
              bg: 'rgba(22,51,42,0.08)',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18" />
                </svg>
              ),
            },
            {
              label: 'جميع المناسبات',
              value: events.created.length + events.attending.length,
              sub: 'منظمة و مدعو ليها',
              href: '/events/mine',
              color: C.gold,
              bg: 'rgba(199,154,73,0.15)',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              ),
            },
          ].map((stat) => (
            <Link key={stat.label} href={stat.href}>
              <div
                className="rounded-[28px] p-5 md:p-6 flex items-start justify-between transition-all duration-200 cursor-pointer"
                style={{ background: C.creamSoft, border: '1px solid rgba(36,28,20,0.08)', boxShadow: '0 1px 2px rgba(36,28,20,0.04)' }}
              >
                <div className="min-w-0 text-right">
                  <p className="text-[11px] uppercase tracking-[0.14em] font-semibold mb-3" style={{ color: C.muted }}>{stat.label}</p>
                  <p className="text-[34px] md:text-[42px] leading-none font-semibold tracking-tight mb-2" style={{ color: C.ink }}>
                    {loading ? '—' : stat.value}
                  </p>
                  <p className="text-sm" style={{ color: C.muted }}>{stat.sub}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: stat.bg, color: stat.color }}>
                  {stat.icon}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent Events */}
        <div className="rounded-[28px] p-4 md:p-6" style={{ background: C.creamSoft, border: '1px solid rgba(36,28,20,0.08)' }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-arabic text-[17px] font-bold" style={{ color: C.ink }}>آخر المناسبات</h2>
            <Link href="/events/mine" className="text-sm font-semibold hover:underline" style={{ color: C.garnet }}>
               اطّلع على المزيد ←
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 rounded-2xl animate-pulse" style={{ background: 'rgba(36,28,20,0.06)' }} />
              ))}
            </div>
          ) : events.created.length + events.attending.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-sm" style={{ color: C.muted }}>مازال ما كايناش مناسبات.</p>
              <Link href="/events/new" className="text-sm font-semibold hover:underline mt-2 inline-block" style={{ color: C.garnet }}>
                دير أول مناسبة ديالك ←
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {[...events.created.slice(0, 2), ...events.attending.slice(0, 1)].map(event => (
                <Link key={event.id} href={`/events/${event.id}`}>
                  <div
                    className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-2xl transition-all group"
                    style={{ border: '1px solid rgba(36,28,20,0.08)' }}
                  >
                    <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl overflow-hidden flex-shrink-0" style={{ background: C.cream }}>
                      {event.coverImage ? (
                        <img src={event.coverImage} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-5 h-5" style={{ color: C.muted }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-right">
                      <p className="text-sm font-semibold truncate transition-colors" style={{ color: C.ink }}>{event.title}</p>
                      <p className="text-xs" style={{ color: C.muted }}>
                        {event.date ? new Date(event.date).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric', year: 'numeric' }) : 'بلا تاريخ'}
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 text-xs flex-shrink-0" style={{ color: C.muted }}>
                      <span>{event.gifts?.length || 0} كادو</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="rounded-[28px] p-4 md:p-6" style={{ background: C.creamSoft, border: '1px solid rgba(36,28,20,0.08)' }}>
          <h2 className="font-arabic text-[17px] font-bold mb-5" style={{ color: C.ink }}>إجراءات سريعة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                label: 'أنشئ مناسبة جديدة',
                desc: 'ابدأ بتنظيم مناسبتك بكل سهولة',
                href: '/events/new',
                color: C.garnet,
                bg: 'rgba(122,30,41,0.08)',
                icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              },
              {
                label: 'مناسباتي ',
                desc: 'شوف جميع المناسبات ديالك',
                href: '/events/mine',
                color: C.gold,
                bg: 'rgba(199,154,73,0.15)',
                icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              },
              {
                label: 'حجوزاتي ',
                desc: 'الكادوات لي حجزتي',
                href: '/reservations',
                color: C.pine,
                bg: 'rgba(22,51,42,0.08)',
                icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
              },
            ].map(action => (
              <Link key={action.label} href={action.href}>
                <div
                  className="flex items-center gap-4 p-4 rounded-2xl transition-all cursor-pointer group"
                  style={{ border: '1px solid rgba(36,28,20,0.08)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: action.bg, color: action.color }}>
                    {action.icon}
                  </div>
                  <div className="min-w-0 text-right">
                    <p className="text-sm font-semibold transition-colors" style={{ color: C.ink }}>{action.label}</p>
                    <p className="text-xs" style={{ color: C.muted }}>{action.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </main>
    </div>
  )
}