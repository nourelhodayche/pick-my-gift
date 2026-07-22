'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import { getUser, setAuth, getToken, isAuthenticated } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function ProfilePage() {
  const router = useRouter()
  usePageTitle('البروفيل ديالي')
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

    if (!name.trim()) return setError('خاص تكتب السمية')

    setLoading(true)
    try {
      const res = await api.put('/api/auth/profile', { name })
      setAuth(getToken(), res.data)
      setUser(res.data)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err.response?.data?.message || 'وقع شي مشكل، عاود جرب')
    } finally {
      setLoading(false)
    }
  }

  const isAdmin = user?.role === 'admin'

  return (
    <div dir="rtl">
      {/* Header */}
      <div
        className="px-4 md:px-10 py-5 md:py-6"
        style={{ background: C.creamSoft, borderBottom: `1px solid rgba(36,28,20,0.08)` }}
      >
        <h1 className="font-arabic text-[26px] font-bold tracking-tight" style={{ color: C.ink }}>البروفيل ديالي</h1>
        <p className="text-[14px] mt-1" style={{ color: C.muted }}>إدارة المناسبة المعلومات ديالك هنا.</p>
      </div>

      <main className="flex-1 p-4 md:p-10">
        <div className="max-w-xl mx-auto">
          {/* Avatar card */}
          <div
            className="rounded-[24px] p-8 mb-5 flex flex-col items-center text-center"
            style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mb-4"
              style={{
                background: isAdmin ? 'rgba(199,154,73,0.18)' : 'rgba(122,30,41,0.1)',
                color: isAdmin ? '#8A6A2E' : C.garnet,
              }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-bold mb-1" style={{ color: C.ink }}>{user?.name}</h2>
            <p className="text-sm mb-3" style={{ color: C.muted }}>{user?.email}</p>
            <span
              className="text-xs font-bold px-3 py-1 rounded-full"
              style={{
                background: isAdmin ? 'rgba(199,154,73,0.15)' : 'rgba(122,30,41,0.08)',
                color: isAdmin ? '#8A6A2E' : C.garnet,
              }}
            >
              {isAdmin ? 'مدير' : 'مستخدم'}
            </span>
          </div>

          {/* Edit form */}
          <div
            className="rounded-[24px] p-8"
            style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}
          >
            <h3 className="text-[15px] font-bold mb-6" style={{ color: C.ink }}>عدل المعلومات</h3>

            {error && (
              <div
                className="text-sm rounded-xl px-4 py-3 mb-4 text-right"
                style={{ background: 'rgba(122,30,41,0.06)', border: `1px solid rgba(122,30,41,0.2)`, color: C.garnet }}
              >
                {error}
              </div>
            )}

            {success && (
              <div
                className="text-sm rounded-xl px-4 py-3 mb-4 flex items-center gap-2"
                style={{ background: 'rgba(22,51,42,0.06)', border: `1px solid rgba(22,51,42,0.2)`, color: C.pine }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                تم تحديث البروفيل بنجاح!
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>الاسم الكامل</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-right focus:outline-none focus:ring-2 transition-all"
                  style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink, background: '#fff' }}
                  onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = '0 0 0 3px rgba(122,30,41,0.12)' }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
                  placeholder="السمية الكاملة ديالك"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>البريد الإلكتروني</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-right cursor-not-allowed"
                  style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.muted, background: C.cream }}
                />
                <p className="text-xs mt-1 text-right" style={{ color: C.muted }}>ما يمكنش تبدل البريد الإلكتروني</p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>الصفة</label>
                <input
                  type="text"
                  value={isAdmin ? 'مدير' : 'مستخدم'}
                  disabled
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-right cursor-not-allowed"
                  style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.muted, background: C.cream }}
                />
              </div>

              <button
                type="submit"
                disabled={loading || name === user?.name}
                className="w-full text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
                style={{ background: C.garnet, boxShadow: '0 8px 20px rgba(122,30,41,0.25)' }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    كنسجلو...
                  </>
                ) : 'حفظ التعديلات'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}