'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function AdminEventsPage() {
  const router = useRouter()
  usePageTitle('Events')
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
      setEvents((prev) => prev.filter((e) => e.id !== id))
    } catch (err) {
      alert('Could not delete event')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="flex-1 p-10" style={{ background: C.cream }}>
      <div
        className="bg-white rounded-[28px] overflow-hidden"
        style={{ border: '1px solid rgba(122,30,41,0.08)', boxShadow: '0 2px 10px rgba(35,20,15,0.04)' }}
      >
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(122,30,41,0.08)' }}>
              {['Event', 'Owner', 'Type', 'Date', 'Gifts', 'Guests', ''].map((h) => (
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
          <tbody style={{ borderColor: 'rgba(122,30,41,0.06)' }} className="divide-y" >
            {loading
              ? [...Array(4)].map((_, i) => (
                  <tr key={i}>
                    {[...Array(7)].map((_, j) => (
                      <td key={j} className="px-6 py-4">
                        <div
                          className="h-4 rounded animate-pulse"
                          style={{ background: 'rgba(122,30,41,0.06)' }}
                        />
                      </td>
                    ))}
                  </tr>
                ))
              : events.map((event) => (
                  <tr
                    key={event.id}
                    className="transition-colors"
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(122,30,41,0.03)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {event.coverImage ? (
                          <img src={event.coverImage} alt="" className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                        ) : (
                          <div className="w-9 h-9 rounded-lg flex-shrink-0" style={{ background: 'rgba(122,30,41,0.06)' }} />
                        )}
                        <Link
                          href={`/events/${event.id}`}
                          className="text-sm font-semibold hover:opacity-70 transition-opacity max-w-[180px] truncate block"
                          style={{ color: C.ink }}
                        >
                          {event.title}
                        </Link>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>{event.owner?.name}</td>
                    <td className="px-6 py-4">
                      {event.eventType && (
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{ background: 'rgba(122,30,41,0.08)', color: C.garnet }}
                        >
                          {event.eventType}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>
                      {event.date
                        ? new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                        : '—'}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>{event._count?.gifts || 0}</td>
                    <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>{event._count?.attendees || 0}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(event.id)}
                        disabled={deletingId === event.id}
                        className="text-xs px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                        style={{ color: '#DC2626' }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(220,38,38,0.08)')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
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
  )
}