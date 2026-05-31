'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import TopBar from '@/components/layout/Topbar'

export default function AdminUsersPage() {
  const router = useRouter()
  const user = getUser()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    if (!isAuthenticated() || user?.role !== 'admin') {
      router.push('/dashboard')
      return
    }
    const load = async () => {
      try {
        const res = await api.get('/api/admin/users')
        setUsers(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this user? This will also delete all their events and reservations.')) return
    setDeletingId(id)
    try {
      await api.delete(`/api/admin/users/${id}`)
      setUsers(prev => prev.filter(u => u.id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete user')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">

      <TopBar title="Users" />


        <main className="flex-1 p-10">
          <div className="bg-white rounded-2xl border border-[#EEF1F6] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#EEF1F6]">
                  {['User', 'Email', 'Role', 'Events', 'Reservations', 'Joined', ''].map(h => (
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
                      {[...Array(7)].map((_, j) => (
                        <td key={j} className="px-6 py-4">
                          <div className="h-4 bg-gray-100 rounded animate-pulse" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : users.map(u => (
                  <tr key={u.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${u.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-[#2563FF]'}`}>
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-semibold text-[#111827]">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#667085]">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${u.role === 'admin' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-[#2563FF]'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#667085]">{u._count?.events || 0}</td>
                    <td className="px-6 py-4 text-sm text-[#667085]">{u._count?.reservations || 0}</td>
                    <td className="px-6 py-4 text-sm text-[#98A2B3]">
                      {new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => handleDelete(u.id)}
                          disabled={deletingId === u.id}
                          className="text-xs text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                        >
                          {deletingId === u.id ? 'Deleting...' : 'Delete'}
                        </button>
                      )}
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