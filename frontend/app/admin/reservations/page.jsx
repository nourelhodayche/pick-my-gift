'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import TopBar from '@/components/layout/Topbar'

export default function AdminReservationsPage() {
  const router = useRouter()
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
    <div className="flex min-h-screen bg-[#F8F9FC]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">

        <TopBar title="Reservations" />


        <main className="flex-1 p-10">
          <div className="bg-white rounded-2xl border border-[#EEF1F6] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#EEF1F6]">
                  {['Gift', 'Reserved by', 'Event', 'Price', 'Date'].map(h => (
                    <th key={h} className="text-left px-6 py-4 text-[11px] font-semibold text-[#98A2B3] uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F7]">
                {loading ? (
                  [...Array(4)].map((_, i) => (
                    <tr key={i}>
                      {[...Array(5)].map((_, j) => (
                        <td key={j} className="px-6 py-4">
                          <div className="h-4 bg-gray-100 rounded animate-pulse" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : reservations.map(res => (
                  <tr key={res.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {res.gift?.image ? (
                          <img src={res.gift.image} alt="" className="w-9 h-9 rounded-lg object-cover flex-shrink-0 bg-gray-100" />
                        ) : (
                          <div className="w-9 h-9 rounded-lg bg-[#F2F4F7] flex-shrink-0" />
                        )}
                        <span className="text-sm font-semibold text-[#111827] max-w-[180px] truncate">
                          {res.gift?.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-[11px] font-bold text-[#2563FF] flex-shrink-0">
                          {res.user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#111827]">{res.user?.name}</p>
                          <p className="text-xs text-[#98A2B3]">{res.user?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#667085]">{res.gift?.event?.title}</td>
                    <td className="px-6 py-4">
                      {res.gift?.price && (
                        <span className="text-sm font-bold text-[#2563FF]">{res.gift.price}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#98A2B3]">
                      {new Date(res.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {!loading && reservations.length === 0 && (
              <div className="text-center py-16">
                <p className="text-[#98A2B3] text-sm">No reservations yet.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}