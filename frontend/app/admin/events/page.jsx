'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Sidebar from '@/components/layout/Sidebar'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import TopBar from '@/components/layout/Topbar'

export default function AdminEventsPage() {
  const router = useRouter()
  const user = getUser()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    if (!isAuthenticated() || user?.role !== 'admin') {
      router.push('/dashboard')
      return
    }
    const load = async () => {
      try {
        const res = await api.get('/api/admin/events')
        setEvents(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this event? This will also delete all gifts and reservations.')) return
    setDeletingId(id)
    try {
      await api.delete(`/api/admin/events/${id}`)
      setEvents(prev => prev.filter(e => e.id !== id))
    } catch (err) {
      alert('Could not delete event')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">

        <TopBar title="Events" />


        <main className="flex-1 p-10">
          <div className="bg-white rounded-2xl border border-[#EEF1F6] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#EEF1F6]">
                  {['Event', 'Owner', 'Type', 'Date', 'Gifts', 'Guests', ''].map(h => (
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
                      {[...Array(8)].map((_, j) => (
                        <td key={j} className="px-6 py-4">
                          <div className="h-4 bg-gray-100 rounded animate-pulse" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : events.map(event => (
                  <tr key={event.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {event.coverImage ? (
                          <img src={event.coverImage} alt="" className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                        ) : (
                          <div className="w-9 h-9 rounded-lg bg-[#F2F4F7] flex-shrink-0" />
                        )}
                        <Link href={`/events/${event.id}`} className="text-sm font-semibold text-[#111827] hover:text-[#2563FF] transition-colors max-w-[180px] truncate block">
                          {event.title}
                        </Link>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#667085]">{event.owner?.name}</td>
                    <td className="px-6 py-4">
                      {event.eventType && (
                        <span className="text-xs bg-blue-50 text-[#2563FF] font-semibold px-2.5 py-1 rounded-full">
                          {event.eventType}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#98A2B3]">
                      {event.date ? new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#667085]">{event._count?.gifts || 0}</td>
                    <td className="px-6 py-4 text-sm text-[#667085]">{event._count?.attendees || 0}</td>
                    {/* <td className="px-6 py-4 text-sm text-[#667085]">{event._count?.reservations || 0}</td>  */}
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(event.id)}
                        disabled={deletingId === event.id}
                        className="text-xs text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                      >
                        {deletingId === event.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}