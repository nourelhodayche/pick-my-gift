'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api'
import { getUser, isAuthenticated } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function AdminUsersPage() {
  const router = useRouter()
  usePageTitle('Users')
  const user = getUser()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)
  const [changingRoleId, setChangingRoleId] = useState(null)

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
      setUsers((prev) => prev.filter((u) => u.id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Could not delete user')
    } finally {
      setDeletingId(null)
    }
  }

  const handleRoleToggle = async (id, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin'
    if (!confirm(`Change this user's role to "${newRole}"?`)) return
    setChangingRoleId(id)
    try {
      const res = await api.patch(`/api/admin/users/${id}/role`, { role: newRole })
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role: res.data.role } : u)))
    } catch (err) {
      alert(err.response?.data?.message || 'Could not change role')
    } finally {
      setChangingRoleId(null)
    }
  }

  // Style distinct pour le rôle admin (doré/ambré) vs utilisateur classique (garnet),
  // pour rester lisible en un coup d'œil sans repartir sur du bleu/violet générique.
  const roleStyle = (role) =>
    role === 'admin'
      ? { bg: 'rgba(180,131,42,0.12)', color: '#8A6416' }
      : { bg: 'rgba(122,30,41,0.08)', color: C.garnet }

  return (
    <main className="flex-1 p-10" style={{ background: C.cream }}>
      <div
        className="bg-white rounded-[28px] overflow-hidden"
        style={{ border: '1px solid rgba(122,30,41,0.08)', boxShadow: '0 2px 10px rgba(35,20,15,0.04)' }}
      >
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(122,30,41,0.08)' }}>
              {['User', 'Email', 'Role', 'Events', 'Reservations', 'Joined', ''].map((h) => (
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
              : users.map((u) => {
                  const role = roleStyle(u.role)
                  const isSelf = u.id === user?.id
                  return (
                    <tr
                      key={u.id}
                      className="transition-colors"
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(122,30,41,0.03)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td className="px-6 py-4">
                        <Link href={`/admin/users/${u.id}`} className="flex items-center gap-3 hover:opacity-70 transition-opacity">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                            style={{ background: role.bg, color: role.color }}
                          >
                            {u.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-sm font-semibold" style={{ color: C.ink }}>{u.name}</span>
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>{u.email}</td>
                      <td className="px-6 py-4">
                        <span
                          className="text-xs font-bold px-2.5 py-1 rounded-full"
                          style={{ background: role.bg, color: role.color }}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>{u._count?.events || 0}</td>
                      <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>{u._count?.reservations || 0}</td>
                      <td className="px-6 py-4 text-sm" style={{ color: C.muted }}>
                        {new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                      <td className="px-6 py-4">
                        {!isSelf && (
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleRoleToggle(u.id, u.role)}
                              disabled={changingRoleId === u.id}
                              className="text-xs px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                              style={{ color: '#8A6416' }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(180,131,42,0.1)')}
                              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                            >
                              {changingRoleId === u.id
                                ? '...'
                                : u.role === 'admin' ? 'Remove admin' : 'Make admin'}
                            </button>
                            <button
                              onClick={() => handleDelete(u.id)}
                              disabled={deletingId === u.id}
                              className="text-xs px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                              style={{ color: '#DC2626' }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(220,38,38,0.08)')}
                              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                            >
                              {deletingId === u.id ? 'Deleting...' : 'Delete'}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
          </tbody>
        </table>
      </div>
    </main>
  )
}