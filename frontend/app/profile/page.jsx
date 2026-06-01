'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/Topbar'
import api from '@/lib/api'
import { getUser, setAuth, getToken, isAuthenticated } from '@/lib/auth'

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login')
      return
    }
    const u = getUser()
    setUser(u)
    setName(u?.name || '')
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!name.trim()) return setError('Name is required')

    setLoading(true)
    try {
      const res = await api.put('/api/auth/profile', { name })
      // Update localStorage
      setAuth(getToken(), res.data)
      setUser(res.data)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const colorClass = user?.role === 'admin'
    ? 'bg-purple-100 text-purple-600'
    : 'bg-blue-100 text-[#2563FF]'

  return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar title="Profile" />

        <main className="flex-1 p-10">
          <div className="max-w-xl mx-auto">

            {/* Avatar card */}
            <div className="bg-white rounded-3xl border border-[#EEF1F6] p-8 mb-5 flex flex-col items-center text-center">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mb-4 ${colorClass}`}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-bold text-[#111827] mb-1">{user?.name}</h2>
              <p className="text-sm text-[#98A2B3] mb-3">{user?.email}</p>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${user?.role === 'admin' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-[#2563FF]'}`}>
                {user?.role === 'admin' ? '⚡ Administrator' : '👤 User'}
              </span>
            </div>

            {/* Edit form */}
            <div className="bg-white rounded-3xl border border-[#EEF1F6] p-8">
              <h3 className="text-[15px] font-bold text-[#111827] mb-6">Edit Profile</h3>

              {error && (
                <div className="bg-red-50 border border-red-100 text-red-500 text-sm rounded-xl px-4 py-3 mb-4">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-50 border border-green-100 text-green-600 text-sm rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                  </svg>
                  Profile updated successfully!
                </div>
              )}

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#344054] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563FF]/20 focus:border-[#2563FF] transition-all"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#344054] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm text-[#98A2B3] bg-[#F8F9FC] cursor-not-allowed"
                  />
                  <p className="text-xs text-[#98A2B3] mt-1">Email cannot be changed</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#344054] mb-1.5">Role</label>
                  <input
                    type="text"
                    value={user?.role || ''}
                    disabled
                    className="w-full px-4 py-2.5 border border-[#D0D5DD] rounded-xl text-sm text-[#98A2B3] bg-[#F8F9FC] cursor-not-allowed capitalize"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || name === user?.name}
                  className="w-full bg-[#2563FF] hover:bg-[#1D4ED8] text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                      Saving...
                    </>
                  ) : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}