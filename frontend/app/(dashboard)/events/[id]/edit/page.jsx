'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import api from '@/lib/api'
import { getUser } from '@/lib/auth'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function EditEventPage() {
  const { id } = useParams()
  const router = useRouter()
  const user = getUser()
  const [form, setForm] = useState({ title: '', description: '', date: '', location: '', eventType: '', guestCount: '', coverImage: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [coverImageFile, setCoverImageFile] = useState(null)
  const [removeCoverImage, setRemoveCoverImage] = useState(false)

  usePageTitle(form.title ? `تعديل المناسبة — ${form.title}` : 'كايتحمل...')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/api/events/${id}`)
        const event = res.data

        if (event.ownerId !== user?.id) {
          router.push(`/events/${id}`)
          return
        }

        setForm({
          title: event.title || '',
          description: event.description || '',
          date: event.date ? new Date(event.date).toISOString().split('T')[0] : '',
          location: event.location || '',
          eventType: event.eventType || '',
          guestCount: event.guestCount || '',
          coverImage: event.coverImage || ''
        })
      } catch {
        router.push('/dashboard')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    setCoverImageFile(file)
    setRemoveCoverImage(false)
    const reader = new FileReader()
    reader.onload = (e) => setForm(prev => ({ ...prev, coverImage: e.target.result }))
    reader.readAsDataURL(file)
  }

  const handleRemoveImage = () => {
    setCoverImageFile(null)
    setRemoveCoverImage(true)
    setForm(prev => ({ ...prev, coverImage: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.title) return setError('العنوان خاصو يتعمر')
    setSaving(true)
    try {
      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('description', form.description)
      formData.append('date', form.date)
      formData.append('location', form.location)
      formData.append('eventType', form.eventType)
      formData.append('guestCount', form.guestCount)

      if (coverImageFile) {
        formData.append('coverImage', coverImageFile)
      }
      if (removeCoverImage) {
        formData.append('removeCoverImage', 'true')
      }

      await api.put(`/api/events/${id}`, formData)
      router.push(`/events/${id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'وقع شي مشكل')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: C.garnet, borderTopColor: 'transparent' }} />
    </div>
  )

  return (
    <main dir="rtl" className="flex-1 p-4 md:p-10">
      <div className="max-w-2xl mx-auto">
        <div className="rounded-3xl p-5 md:p-8" style={{ background: C.creamSoft, border: `1px solid rgba(36,28,20,0.08)` }}>
          <h2 className="font-arabic text-lg font-bold mb-6" style={{ color: C.ink }}>تعديل تفاصيل المناسبة</h2>

          {error && (
            <div className="text-sm rounded-xl px-4 py-3 mb-5" style={{ background: 'rgba(122,30,41,0.08)', border: `1px solid rgba(122,30,41,0.2)`, color: C.garnet }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>عنوان المناسبة</label>
              <input
                type="text" name="title" value={form.title} onChange={handleChange} required
                className="w-full px-4 py-2.5 rounded-xl text-sm text-right focus:outline-none transition-all"
                style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff', color: C.ink }}
                onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = `0 0 0 3px rgba(122,30,41,0.12)` }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>الوصف</label>
              <textarea
                name="description" value={form.description} onChange={handleChange} rows={3}
                className="w-full px-4 py-2.5 rounded-xl text-sm text-right focus:outline-none transition-all resize-none"
                style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff', color: C.ink }}
                onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = `0 0 0 3px rgba(122,30,41,0.12)` }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>التاريخ</label>
                <input
                  type="date" name="date" value={form.date} onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-right focus:outline-none transition-all"
                  style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff', color: C.ink }}
                  onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = `0 0 0 3px rgba(122,30,41,0.12)` }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>الموقع</label>
                <input
                  type="text" name="location" value={form.location} onChange={handleChange}
                  placeholder="المدينة ولا البلاصة"
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-right focus:outline-none transition-all"
                  style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff', color: C.ink }}
                  onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = `0 0 0 3px rgba(122,30,41,0.12)` }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>نوع المناسبة</label>
                <input
                  type="text" name="eventType" value={form.eventType} onChange={handleChange}
                  placeholder="زفاف، عيد ميلاد..."
                  list="eventTypesList"
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-right focus:outline-none transition-all"
                  style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff', color: C.ink }}
                  onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = `0 0 0 3px rgba(122,30,41,0.12)` }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
                />
                <datalist id="eventTypesList">
                  {['زفاف', 'عيد ميلاد', 'Baby Shower', 'تخرج', 'عيد الزواج', 'دخول لدار جديدة'].map(t => (
                    <option key={t} value={t} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>عدد المدعوين المتوقع</label>
                <input
                  type="number" name="guestCount" value={form.guestCount} onChange={handleChange}
                  placeholder="مثال: 50" min="1"
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-right focus:outline-none transition-all"
                  style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff', color: C.ink }}
                  onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = `0 0 0 3px rgba(122,30,41,0.12)` }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
                />
              </div>
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: C.ink }}>صورة الغلاف</label>
              <div
                onClick={() => document.getElementById('editCoverInput').click()}
                className="w-full h-36 rounded-xl border-2 border-dashed cursor-pointer overflow-hidden relative transition-all"
                style={{ borderColor: 'rgba(36,28,20,0.2)' }}
              >
                {form.coverImage ? (
                  <>
                    <img src={form.coverImage} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" style={{ background: 'rgba(20,15,10,0.4)' }}>
                      <p className="text-white text-sm font-semibold"> اضغط لتعديل صورة الغلاف</p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-2">
                    <svg className="w-6 h-6" style={{ color: C.muted }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    <p className="text-sm" style={{ color: C.muted }}>اضغط لإضافة صورة الغلاف</p>
                  </div>
                )}
                <input
                  id="editCoverInput" type="file" accept="image/*"
                  onChange={(e) => handleImageFile(e.target.files[0])}
                  className="hidden"
                />
              </div>
              {form.coverImage && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="mt-2 text-sm font-semibold hover:underline"
                  style={{ color: C.garnet }}
                >
                  حذف الصورة
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => router.push(`/events/${id}`)}
                className="flex-1 font-semibold py-2.5 rounded-xl transition-all text-sm order-2 sm:order-1"
                style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink }}
              >
                إلغاء
              </button>
              <button
                type="submit" disabled={saving}
                className="flex-1 text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-60 text-sm flex items-center justify-center gap-2 order-1 sm:order-2"
                style={{ background: C.garnet }}
              >
                {saving ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    كايسجل...
                  </>
                ) : 'حفظ التغييرات'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}