'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function AdminReservationsPage() {
  const router = useRouter()
  usePageTitle('Reservations')
  const user = getUser()
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated() || user?.role !== 'admin') {
      router.push('/dashboard')
      return
    }
    const load = async () => {
      try {
        const res = await api.get('/api/admin/reservations')
        setReservations(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <main className="flex-1 p-10" style={{ background: C.cream }}>
      <div
        className="bg-white rounded-[28px] overflow-hidden"
        style={{ border: '1px solid rgba(122,30,41,0.08)', boxShadow: '0 2px 10px rgba(35,20,15,0.04)' }}
      >
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(122,30,41,0.08)' }}>
              {['Gift', 'Reserved by', 'Event', 'Date'].map((h) => (
                <th
                  key={h}
                  className="text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: C.muted }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'rgba(122,30,41,0.06)' }}>
            {loading
              ? [...Array(4)].map((_, i) => (
                  <tr key={i}>
                    {[...Array(4)].map((_, j) => (
                      <td key={j} className="px-6 py-4">
                        <div
                          className="h-4 rounded animate-pulse"
                          style={{ background: 'rgba(122,30,41,0.06)' }}
                        />
                      </td>
                    ))}
                  </tr>
                ))
              : reservations.map((res) => (
                  <tr
                    key={res.id}
                    className="transition-colors"
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(122,30,41,0.03)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {res.gift?.image ? (
                          <img
                            src={res.gift.image}
                            alt=""
                            className="w-9 h-9 rounded-lg object-cover flex-shrink-0"
                            style={{ background: 'rgba(122,30,41,0.06)' }}
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-lg flex-shrink-0" style={{ background: 'rgba(122,30,41,0.06)' }} />
                        )}
                        <span className="text-sm font-semibold max-w-[180px] truncate" style={{ color: C.ink }}>
                          {res.gift?.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                          style={{ background: 'rgba(122,30,41,0.1)', color: C.garnet }}
                        >
                          {res.user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-semibold" style={{ color: C.ink }}>{res.user?.name}</p>
                          <p className="text-xs" style={{ color: C.muted }}>{res.user?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>{res.gift?.event?.title}</td>
                    <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>
                      {new Date(res.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>

        {!loading && reservations.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm" style={{ color: C.muted }}>No reservations yet.</p>
          </div>
        )}
      </div>
    </main>
  )
}