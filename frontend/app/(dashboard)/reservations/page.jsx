'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api'
import { isAuthenticated } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function ReservationsPage() {
  const router = useRouter()
  usePageTitle('الحجوزات ديالي')
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancellingId, setCancellingId] = useState(null)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login')
      return
    }
    const load = async () => {
      try {
        const res = await api.get('/api/reservations/mine')
        setReservations(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleCancel = async (giftId) => {
    if (!confirm('واش بغيتي تلغي هاد الحجز؟')) return
    setCancellingId(giftId)
    try {
      await api.delete(`/api/reservations/gifts/${giftId}`)
      setReservations(prev => prev.filter(r => r.giftId !== giftId))
    } catch {
      alert('ما قدرناش نلغيو الحجز.')
    } finally {
      setCancellingId(null)
    }
  }

  return (
    <div dir="rtl">
      {/* Header */}
      <div
        className="px-4 sm:px-6 lg:px-10 py-5 sm:py-6"
        style={{ background: C.creamSoft, borderBottom: `1px solid rgba(36,28,20,0.08)` }}
      >
        <h1 className="font-arabic text-[22px] sm:text-[26px] font-bold tracking-tight" style={{ color: C.ink }}>الحجوزات ديالي</h1>
        <p className="text-[14px] mt-1" style={{ color: C.muted }}>الكادوات لي حجزتي ف جميع المناسبات.</p>
      </div>

      <main className="flex-1 p-4 sm:p-6 lg:p-10">
        {loading ? (
          <div className="grid grid-cols-1 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 rounded-2xl animate-pulse" style={{ background: 'rgba(36,28,20,0.06)' }} />
            ))}
          </div>
        ) : reservations.length === 0 ? (
          <div className="rounded-[28px] p-16 text-center" style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: 'rgba(122,30,41,0.08)' }}>
              <svg className="w-8 h-8" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <p className="font-bold text-[16px] mb-2" style={{ color: C.ink }}>مازال ما عندكش حجوزات</p>
            <p className="text-sm mb-6" style={{ color: C.muted }}>دخل لشي مناسبة وحجز كادو باش يبان هنا.</p>
            <Link href="/dashboard" className="text-sm font-semibold hover:underline" style={{ color: C.garnet }}>
              ← دوز للوحة التحكم
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {reservations.map(reservation => (
              <div
                key={reservation.id}
                className="rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 transition-all"
                style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}
              >
                {/* Gift Image + Info */}
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0" style={{ background: C.cream }}>
                    {reservation.gift?.image ? (
                      <img src={reservation.gift.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-7 h-7" style={{ color: 'rgba(36,28,20,0.25)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 text-right">
                    <p className="font-semibold text-[14px] truncate" style={{ color: C.ink }}>{reservation.gift?.name}</p>
                    {reservation.gift?.event && (
                      <p className="text-xs mt-1 flex items-center justify-end gap-1.5" style={{ color: C.muted }}>
                        {reservation.gift.event.date && (
                          <span>· {new Date(reservation.gift.event.date).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        )}
                        {reservation.gift.event.title}
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </p>
                    )}
                  </div>
                </div>

                {/* Status + Actions */}
                <div className="flex items-center gap-2 sm:gap-3 flex-wrap sm:flex-nowrap justify-between sm:justify-start">
                  <span
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{ color: C.pine, background: 'rgba(22,51,42,0.08)' }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: C.pine }} />
                    محجوز
                  </span>

                  {reservation.gift?.url && (
                    <a
                      href={reservation.gift.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                      style={{ color: C.muted, border: `1px solid rgba(36,28,20,0.12)` }}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                        <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      شوف
                    </a>
                  )}

                  <button
                    onClick={() => handleCancel(reservation.giftId)}
                    disabled={cancellingId === reservation.giftId}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-60 flex items-center gap-1.5"
                    style={{ color: C.garnet, background: 'rgba(122,30,41,0.06)', border: `1px solid rgba(122,30,41,0.15)` }}
                  >
                    {cancellingId === reservation.giftId ? (
                      <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                    ) : (
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                    إلغاء
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}