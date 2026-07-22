'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function CreateEventPage() {
  const router = useRouter()
  usePageTitle('مناسبة جديدة')
  const [form, setForm] = useState({
    title: '',
    date: '',
    eventType: '',
    guestCount: '',
    description: '',
    location: '',
    coverImage: ''
  })
  const [dragOver, setDragOver] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [coverImageFile, setCoverImageFile] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    setCoverImageFile(file)
    const reader = new FileReader()
    reader.onload = (e) => setForm(prev => ({ ...prev, coverImage: e.target.result }))
    reader.readAsDataURL(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    handleImageFile(file)
  }

  const handleFileInput = (e) => {
    handleImageFile(e.target.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.title) return setError('خاص تكتب سمية المناسبة')
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('date', form.date)
      formData.append('eventType', form.eventType)
      formData.append('guestCount', form.guestCount)
      formData.append('description', form.description)
      formData.append('location', form.location || '')
      if (coverImageFile) {
        formData.append('coverImage', coverImageFile)
      }

      const res = await api.post('/api/events', formData)
      router.push(`/events/${res.data.id}/gifts`)
    } catch (err) {
      setError(err.response?.data?.message || 'وقع شي مشكل، عاود جرب')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div dir="rtl">
      {/* Header */}
      <div
        className="px-4 md:px-10 py-5 md:py-6 flex items-center justify-between gap-4"
        style={{ background: C.creamSoft, borderBottom: `1px solid rgba(36,28,20,0.08)` }}
      >
        <div>
          <h1 className="font-arabic text-[26px] font-bold tracking-tight" style={{ color: C.ink }}>مناسبة جديدة</h1>
          <p className="text-[14px] mt-1" style={{ color: C.muted }}>عبي التفاصيل باش تبدا تنظم الفرحة ديالك.</p>
        </div>
        <span
          className="text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0"
          style={{ color: C.garnet, background: 'rgba(122,30,41,0.08)' }}
        >
          الخطوة 1 من 3
        </span>
      </div>

      <main className="flex-1 px-4 sm:px-6 md:px-10 py-6 sm:py-10 max-w-3xl w-full mx-auto">
        {error && (
          <div
            className="text-sm rounded-xl px-4 py-3 mb-6 text-right"
            style={{ background: 'rgba(122,30,41,0.06)', border: `1px solid rgba(122,30,41,0.2)`, color: C.garnet }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Event Name */}
          <div>
            <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>
              سمية المناسبة
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="مثال: عرس سارة"
              className="w-full px-4 py-3 rounded-xl text-sm text-right placeholder:text-right focus:outline-none focus:ring-2 transition-all"
              style={{
                border: `1px solid rgba(36,28,20,0.15)`,
                color: C.ink,
                background: '#fff',
              }}
              onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = '0 0 0 3px rgba(122,30,41,0.12)' }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
            />
          </div>

          {/* Date + Event Type + Guests */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>التاريخ</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl text-sm text-right focus:outline-none focus:ring-2 transition-all"
                style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink, background: '#fff' }}
                onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = '0 0 0 3px rgba(122,30,41,0.12)' }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>نوع المناسبة</label>
              <input
                type="text"
                name="eventType"
                value={form.eventType}
                onChange={handleChange}
                placeholder="عرس، عيد ميلاد..."
                list="eventTypesList"
                className="w-full px-4 py-3 rounded-xl text-sm text-right placeholder:text-right focus:outline-none focus:ring-2 transition-all"
                style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink, background: '#fff' }}
                onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = '0 0 0 3px rgba(122,30,41,0.12)' }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
              />
              <datalist id="eventTypesList">
                {['عرس', 'عيد ميلاد', 'بيبي شاور', 'تخرج', 'عيد الزواج', 'دخول لدار جديدة', 'خطوبة'].map(type => (
                  <option key={type} value={type} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>عدد المدعوين</label>
              <input
                type="number"
                name="guestCount"
                value={form.guestCount}
                onChange={handleChange}
                placeholder="مثال: 50"
                min="1"
                className="w-full px-4 py-3 rounded-xl text-sm text-right placeholder:text-right focus:outline-none focus:ring-2 transition-all"
                style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink, background: '#fff' }}
                onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = '0 0 0 3px rgba(122,30,41,0.12)' }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>المكان</label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="مثال: أكادير، المغرب"
              className="w-full px-4 py-3 rounded-xl text-sm text-right placeholder:text-right focus:outline-none focus:ring-2 transition-all"
              style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink, background: '#fff' }}
              onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = '0 0 0 3px rgba(122,30,41,0.12)' }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-1.5 text-right" style={{ color: C.ink }}>الوصف</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="عطي شوية تفاصيل على الفرحة ديالك للمدعوين..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl text-sm text-right placeholder:text-right focus:outline-none focus:ring-2 transition-all resize-none"
              style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink, background: '#fff' }}
              onFocus={(e) => { e.target.style.borderColor = C.garnet; e.target.style.boxShadow = '0 0 0 3px rgba(122,30,41,0.12)' }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(36,28,20,0.15)'; e.target.style.boxShadow = 'none' }}
            />
          </div>

          {/* Cover Image */}
          <div>
            <label className="block text-[11px] font-bold tracking-[0.12em] uppercase mb-2 text-right" style={{ color: C.muted }}>
              صورة الغلاف
            </label>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById('coverInput').click()}
              className="relative w-full h-52 rounded-2xl border-2 border-dashed overflow-hidden cursor-pointer transition-all"
              style={{
                borderColor: dragOver ? C.garnet : 'rgba(36,28,20,0.15)',
                background: dragOver ? 'rgba(122,30,41,0.05)' : 'transparent',
              }}
            >
              {form.coverImage ? (
                <>
                  <img
                    src={form.coverImage}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-2">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                    </div>
                    <p className="text-white text-sm font-semibold">دوس باش تبدل الصورة</p>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(122,30,41,0.08)' }}>
                    <svg className="w-6 h-6" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold" style={{ color: C.ink }}>حط الصورة ديال الغلاف هنا</p>
                    <p className="text-xs mt-0.5" style={{ color: C.muted }}>الحجم المستحسن: 1200 × 600px (بحد أقصى 5MB)</p>
                  </div>
                </div>
              )}
              <input
                id="coverInput"
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 text-white text-sm font-semibold px-8 py-3 rounded-xl transition-all disabled:opacity-60 order-1"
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
              ) : 'حفظ ومتابعة للهدايا'}
            </button>
            <Link
              href="/dashboard"
              className="px-6 py-3 text-sm font-semibold rounded-xl transition-all text-center order-2"
              style={{ border: `1px solid rgba(36,28,20,0.15)`, color: C.ink }}
            >
              إلغاء
            </Link>
          </div>
        </form>
      </main>
    </div>
  )
}