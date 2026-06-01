'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Sidebar from '@/components/layout/Sidebar'
import api from '@/lib/api'
import { isAuthenticated } from '@/lib/auth'
import TopBar from '@/components/layout/Topbar'

export default function ReservationsPage() {
  const router = useRouter()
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
    if (!confirm('Cancel this reservation?')) return
    setCancellingId(giftId)
    try {
      await api.delete(`/api/reservations/gifts/${giftId}`)
      setReservations(prev => prev.filter(r => r.giftId !== giftId))
    } catch {
      alert('Could not cancel reservation.')
    } finally {
      setCancellingId(null)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <div className="bg-white border-b border-[#EEF1F6] px-10 py-6">
          <h1 className="text-[28px] font-bold text-[#111827] tracking-tight">My Reservations</h1>
          <p className="text-[14px] text-[#98A2B3] mt-1">Gifts you have reserved across all events.</p>
        </div>

        <main className="flex-1 p-10">

          {loading ? (
            <div className="grid grid-cols-1 gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-24 bg-white rounded-2xl animate-pulse border border-[#EEF1F6]" />
              ))}
            </div>
          ) : reservations.length === 0 ? (
            <div className="bg-white border border-[#EEF1F6] rounded-[28px] p-16 text-center">
              <div className="w-16 h-16 bg-[#EEF3FF] rounded-2xl flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-[#2563FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
                </svg>
              </div>
              <p className="text-[#111827] font-bold text-[16px] mb-2">No reservations yet</p>
              <p className="text-[#98A2B3] text-sm mb-6">Join an event and reserve a gift to see it here.</p>
              <Link href="/dashboard" className="text-[#2563FF] text-sm font-semibold hover:underline">
                Go to Dashboard →
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {reservations.map(reservation => (
                <div key={reservation.id} className="bg-white border border-[#EEF1F6] rounded-2xl p-5 flex items-center gap-5 hover:shadow-[0_2px_12px_rgba(37,99,255,0.06)] transition-all">

                  {/* Gift Image */}
                  <div className="w-16 h-16 rounded-xl bg-[#F8F9FC] overflow-hidden flex-shrink-0">
                    {reservation.gift?.image ? (
                      <img src={reservation.gift.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-7 h-7 text-[#D0D5DD]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18"/>
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Gift Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#111827] text-[14px] truncate">{reservation.gift?.name}</p>
                    {/* {reservation.gift?.price && (
                     <p className="text-[#2563FF] font-bold text-[15px] mt-0.5">{reservation.gift.price} MAD</p>
                    )} */}
                    {reservation.gift?.event && (
                      <p className="text-[#98A2B3] text-xs mt-1 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                        </svg>
                        {reservation.gift.event.title}
                        {reservation.gift.event.date && (
                          <span>· {new Date(reservation.gift.event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        )}
                      </p>
                    )}
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                      Reserved
                    </span>

                    {/* View Product */}
                    {reservation.gift?.url && (
                      <a href={reservation.gift.url} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-[#98A2B3] border border-[#EEF1F6] px-3 py-1.5 rounded-lg hover:border-[#D0D5DD] transition-colors flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                          <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                        View
                      </a>
                    )}

                    {/* Cancel */}
                    <button
                      onClick={() => handleCancel(reservation.giftId)}
                      disabled={cancellingId === reservation.giftId}
                      className="text-xs font-semibold text-red-500 bg-red-50 border border-red-100 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-60 flex items-center gap-1.5"
                    >
                      {cancellingId === reservation.giftId ? (
                        <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                        </svg>
                      ) : (
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                      )}
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}