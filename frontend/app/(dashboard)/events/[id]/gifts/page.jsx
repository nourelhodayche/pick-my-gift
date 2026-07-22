'use client'

import { useEffect, useState, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import api from '@/lib/api'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp']

export default function AddGiftsPage() {
  const { id } = useParams()
  const router = useRouter()
  const fileInputRef = useRef(null)
  const [event, setEvent] = useState(null)
  const [gifts, setGifts] = useState([])
  const [activeTab, setActiveTab] = useState('smart')

  const [url, setUrl] = useState('')
  const [scraping, setScraping] = useState(false)
  const [scrapeError, setScrapeError] = useState('')

  const [manualName, setManualName] = useState('')
  const [manualPrice, setManualPrice] = useState('')
  const [manualImagePreview, setManualImagePreview] = useState(null)
  const [manualImageError, setManualImageError] = useState('')
  const [manualError, setManualError] = useState('')
  const [savingManual, setSavingManual] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const [deletingId, setDeletingId] = useState(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [validating, setValidating] = useState(false)

  const [editingGift, setEditingGift] = useState(null)
  const [editName, setEditName] = useState('')
  const [editPrice, setEditPrice] = useState('')
  const [editImagePreview, setEditImagePreview] = useState(null)
  const [editImageError, setEditImageError] = useState('')
  const [editError, setEditError] = useState('')
  const [savingEdit, setSavingEdit] = useState(false)
  const editFileInputRef = useRef(null)

  usePageTitle(event ? `زيادة كادوات — ${event.title}` : 'كايتحمل...')

  useEffect(() => {
    fetchEvent()
    fetchGifts()
  }, [id])

  const fetchEvent = async () => {
    try {
      const res = await api.get(`/api/events/${id}`)
      setEvent(res.data)
    } catch (err) {
      router.push('/dashboard')
    }
  }

  const fetchGifts = async () => {
    try {
      const res = await api.get(`/api/gifts/event/${id}`)
      setGifts(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleScrape = async () => {
    if (!url.trim()) return
    setScrapeError('')
    setScraping(true)
    try {
      const scrapeRes = await api.post('/api/gifts/scrape', { url })
      const { title, image, price } = scrapeRes.data
      await api.post(`/api/gifts/event/${id}`, { name: title, image, price, url })
      setUrl('')
      fetchGifts()
    } catch (err) {
      console.error(err)
      setScrapeError(err.response?.data?.message || 'ما قدرناش نجيبو هاد الرابط. جرب رابط آخر.')
    } finally {
      setScraping(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleScrape()
    }
  }

  const processImageFile = (file) => {
    setManualImageError('')
    if (!file) return
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setManualImageError('غير PNG، JPG ولا WEBP مقبولين.')
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setManualImageError('الصورة خاصها تكون أصغر من 5MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => setManualImagePreview(reader.result)
    reader.onerror = () => setManualImageError('ما قدرناش نقراو هاد الصورة. جرب ملف آخر.')
    reader.readAsDataURL(file)
  }

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0]
    processImageFile(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    processImageFile(file)
  }

  const resetManualForm = () => {
    setManualName('')
    setManualPrice('')
    setManualImagePreview(null)
    setManualImageError('')
    setManualError('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSaveManualGift = async () => {
    setManualError('')
    if (!manualName.trim()) {
      setManualError('سمية الكادو خاصها تتعمر.')
      return
    }
    setSavingManual(true)
    try {
      await api.post(`/api/gifts/event/${id}`, {
        name: manualName.trim(),
        price: manualPrice.trim() || null,
        image: manualImagePreview || null,
        url: null
      })
      resetManualForm()
      fetchGifts()
      setActiveTab('smart')
    } catch (err) {
      console.error(err)
      setManualError(err.response?.data?.message || 'ما قدرناش نسجلو هاد الكادو. عاود جرب.')
    } finally {
      setSavingManual(false)
    }
  }

  const requestDelete = (giftId) => setConfirmDeleteId(giftId)
  const cancelDelete = () => setConfirmDeleteId(null)

  const confirmDelete = async () => {
    if (!confirmDeleteId) return
    const giftId = confirmDeleteId
    setDeletingId(giftId)
    try {
      await api.delete(`/api/gifts/${giftId}`)
      setGifts(prev => prev.filter(g => g.id !== giftId))
    } catch (err) {
      console.error(err)
    } finally {
      setDeletingId(null)
      setConfirmDeleteId(null)
    }
  }

  const giftPendingDelete = gifts.find(g => g.id === confirmDeleteId) || null

  const handleValidate = async () => {
    if (gifts.length === 0) return
    setValidating(true)
    router.push(`/events/${id}/invite`)
  }

  const requestEdit = (gift) => {
    setEditingGift(gift)
    setEditName(gift.name)
    setEditPrice(gift.price || '')
    setEditImagePreview(gift.image || null)
    setEditImageError('')
    setEditError('')
  }

  const cancelEdit = () => {
    setEditingGift(null)
    setEditName('')
    setEditPrice('')
    setEditImagePreview(null)
    setEditImageError('')
    setEditError('')
    if (editFileInputRef.current) editFileInputRef.current.value = ''
  }

  const handleEditImageChange = (e) => {
    const file = e.target.files?.[0]
    setEditImageError('')
    if (!file) return
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setEditImageError('غير PNG، JPG ولا WEBP مقبولين.')
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setEditImageError('الصورة خاصها تكون أصغر من 5MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => setEditImagePreview(reader.result)
    reader.onerror = () => setEditImageError('ما قدرناش نقراو هاد الصورة. جرب ملف آخر.')
    reader.readAsDataURL(file)
  }

  const handleSaveEdit = async () => {
    setEditError('')
    if (!editName.trim()) {
      setEditError('سمية الكادو خاصها تتعمر.')
      return
    }
    setSavingEdit(true)
    try {
      await api.put(`/api/gifts/${editingGift.id}`, {
        name: editName.trim(),
        price: editPrice.trim() || null,
        image: editImagePreview || null
      })
      setGifts(prev => prev.map(g =>
        g.id === editingGift.id
          ? { ...g, name: editName.trim(), price: editPrice.trim() || null, image: editImagePreview || null }
          : g
      ))
      cancelEdit()
    } catch (err) {
      console.error(err)
      setEditError(err.response?.data?.message || 'ما قدرناش نبدلو هاد الكادو. عاود جرب.')
    } finally {
      setSavingEdit(false)
    }
  }

  return (
    <div dir="rtl" style={{ background: C.cream }}>

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 px-4 md:px-12 py-6 md:py-10">
          {/* Header */}
          <div className="mb-8">
            {event && (
              <div className="flex items-center gap-2 text-sm font-medium mb-3" style={{ color: C.muted }}>
                <svg className="w-4 h-4" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18" />
                </svg>
                <span className="font-semibold uppercase tracking-wider text-xs" style={{ color: C.garnet }}>
                  {event.eventType || event.title}
                </span>
              </div>
            )}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h1 className="font-arabic text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight mb-2" style={{ color: C.ink }}>
                   أنشئ قائمة الكادوات ديالك
                </h1>
                <p className="text-[15px]" style={{ color: C.muted }}>
                  أضف أي منتوجات من أي متجر ولا دخلهم بيدك باش تخصص المجموعة ديالك.
                </p>
              </div>
              <span className="text-sm font-semibold" style={{ color: C.garnet }}>خطوة 2 من 3</span>
            </div>

            {/* Tab Switcher */}
            <div className="inline-flex rounded-xl p-1" style={{ background: C.creamSoft, border: `1px solid rgba(36,28,20,0.08)` }}>
              <button
                onClick={() => setActiveTab('smart')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                style={activeTab === 'smart' ? { background: 'rgba(122,30,41,0.1)', color: C.garnet } : { color: C.muted }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                رابط ذكي
              </button>
              <button
                onClick={() => setActiveTab('manual')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                style={activeTab === 'manual' ? { background: 'rgba(122,30,41,0.1)', color: C.garnet } : { color: C.muted }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
بدون رابط
              </button>
            </div>
          </div>

          {/* SMART LINK TAB */}
          {activeTab === 'smart' && (
            <>
              <div className="rounded-2xl p-5 mb-6" style={{ background: C.creamSoft, border: `1px solid rgba(36,28,20,0.08)` }}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div
                    className="flex-1 flex items-center gap-3 rounded-xl px-4 py-3 transition-all"
                    style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff' }}
                  >
                    <svg className="w-5 h-5 flex-shrink-0" style={{ color: C.muted }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <input
                      type="url"
                      value={url}
                      onChange={(e) => { setUrl(e.target.value); setScrapeError('') }}
                      onKeyDown={handleKeyDown}
                      placeholder="لصق رابط من Jumia، Marjane Mall..."
                      className="flex-1 text-sm focus:outline-none bg-transparent text-right"
                      style={{ color: C.ink }}
                    />
                    {url && (
                      <button onClick={() => setUrl('')} style={{ color: C.muted }}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                  <button
                    onClick={handleScrape}
                    disabled={scraping || !url.trim()}
                    className="flex items-center justify-center gap-2 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed flex-shrink-0"
                    style={{ background: C.garnet, boxShadow: '0 4px 12px rgba(122,30,41,0.25)' }}
                  >
                    {scraping ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        يجلب معلومات المنتج...
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                         جلب بيانات المنتج 
                      </>
                    )}
                  </button>
                </div>

                {scrapeError && <p className="text-xs mt-2 mr-1" style={{ color: C.garnet }}>{scrapeError}</p>}

                {scraping && (
                  <div className="mt-4 flex items-center gap-3 px-2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full animate-bounce" style={{ background: C.garnet, animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                    <p className="text-sm" style={{ color: C.muted }}>  استخراج بيانات المنتج ...</p>
                  </div>
                )}
              </div>

              {gifts.length === 0 && !scraping && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  {[
                    {
                      color: C.garnet, bg: 'rgba(122,30,41,0.1)',
                      icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      ),
                      title: 'استيراد سريع',
                      desc: 'لصق أي رابط ديال المنتوج وحنا غادي نجيبو الصور والوصف أوتوماتيكياً.'
                    },
                    {
                      color: C.pine, bg: 'rgba(22,51,42,0.1)',
                      icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                      ),
                      title: 'تعاوني',
                      desc: 'خلي الصحاب و العائلة يحجزو الكادوات ف الوقت الحقيقي. بلا ما تكرار الكادو.'
                    },
                    {
                      color: C.gold, bg: 'rgba(199,154,73,0.18)',
                      icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      ),
                      title: 'آمن',
                      desc: 'كل رابط كيتحقق من السلامة قبل ما يتزاد للائحة ديالك.'
                    }
                  ].map((card) => (
                    <div key={card.title} className="rounded-2xl p-5" style={{ background: C.creamSoft, border: `1px solid rgba(36,28,20,0.08)` }}>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: card.bg, color: card.color }}>
                        {card.icon}
                      </div>
                      <p className="text-sm font-bold mb-1" style={{ color: C.ink }}>{card.title}</p>
                      <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{card.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* MANUAL ENTRY TAB */}
          {activeTab === 'manual' && (
            <div className="rounded-2xl p-6 mb-8" style={{ background: C.creamSoft, border: `1px solid rgba(36,28,20,0.08)` }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left column — text fields */}
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: C.ink }}>اسم الكادو</label>
                    <input
                      type="text"
                      value={manualName}
                      onChange={(e) => { setManualName(e.target.value); setManualError('') }}
                      placeholder="مثال: لوحة مفاتيح ميكانيكية GMMK 2"
                      className="w-full rounded-xl px-4 py-2.5 text-sm text-right focus:outline-none transition-all"
                      style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff', color: C.ink }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: C.ink }}>الثمن</label>
                    <div className="flex items-center rounded-xl px-4 py-2.5 transition-all" style={{ border: `1px solid rgba(36,28,20,0.15)`, background: '#fff' }}>
                      <span className="text-sm ml-2" style={{ color: C.muted }}>MAD</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={manualPrice}
                        onChange={(e) => setManualPrice(e.target.value)}
                        placeholder="0.00"
                        className="flex-1 text-sm focus:outline-none bg-transparent text-right"
                        style={{ color: C.ink }}
                      />
                    </div>
                  </div>

                  {manualError && <p className="text-xs" style={{ color: C.garnet }}>{manualError}</p>}
                </div>

                {/* Right column — image upload */}
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: C.ink }}>صورة المنتوج</label>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className="h-[188px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-all px-4"
                    style={isDragging
                      ? { borderColor: C.garnet, background: 'rgba(122,30,41,0.06)' }
                      : { borderColor: 'rgba(36,28,20,0.2)', background: C.cream }}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleFileInputChange}
                      className="hidden"
                    />
                    {manualImagePreview ? (
                      <img src={manualImagePreview} alt="Preview" className="max-h-[150px] rounded-lg object-contain" />
                    ) : (
                      <>
                        <div className="w-9 h-9 rounded-full flex items-center justify-center mb-2" style={{ background: 'rgba(122,30,41,0.1)' }}>
                          <svg className="w-5 h-5" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M12 12v9m0-9l-3 3m3-3l3 3" />
                          </svg>
                        </div>
                        <p className="text-sm font-semibold mb-1" style={{ color: C.ink }}>سحب و لصق الصورة</p>
                        <p className="text-xs mb-3" style={{ color: C.muted }}>زيد تصويرة واضحة ديال الكادو. PNG، JPG ولا WEBP (الأقصى 5MB).</p>
                        <span className="text-xs font-semibold px-3 py-1.5 rounded-lg" style={{ color: C.garnet, background: '#fff', border: `1px solid rgba(36,28,20,0.1)` }}>
                          تصفح الملفات
                        </span>
                      </>
                    )}
                  </div>
                  {manualImageError && <p className="text-xs mt-1.5" style={{ color: C.garnet }}>{manualImageError}</p>}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-6 pt-6" style={{ borderTop: `1px solid rgba(36,28,20,0.08)` }}>
                <button
                  onClick={resetManualForm}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                  style={{ color: C.muted }}
                >
                  إلغاء
                </button>
                <button
                  onClick={handleSaveManualGift}
                  disabled={savingManual || !manualName.trim()}
                  className="flex items-center gap-2 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: C.garnet, boxShadow: '0 4px 12px rgba(122,30,41,0.25)' }}
                >
                  {savingManual && (
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                  )}
                   حفظ الكادو
                </button>
              </div>
            </div>
          )}

          {/* GIFTS GRID */}
          {gifts.length > 0 && (
            <div className="rounded-2xl p-6 mb-6" style={{ background: C.creamSoft, border: `1px solid rgba(36,28,20,0.08)` }}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-arabic text-[16px] font-bold" style={{ color: C.ink }}>
                  ليستة الكادوات
                  <span className="mr-2 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ color: C.garnet, background: 'rgba(122,30,41,0.1)' }}>
                    {gifts.length} {gifts.length === 1 ? 'حاجة' : 'حاجات'}
                  </span>
                </h3>
                <p className="text-xs" style={{ color: C.muted }}>زيد كادوات أخرى بالرابط الذكي ولا أضف بنفسك الفوق</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {gifts.map((gift) => (
                  <div
                    key={gift.id}
                    className="rounded-2xl overflow-hidden flex flex-col transition-shadow"
                    style={{ background: '#fff', border: `1px solid rgba(36,28,20,0.08)` }}
                  >
                    {/* Image */}
                    <div className="relative aspect-square p-4" style={{ background: C.cream }}>
                      {gift.image ? (
                        <img src={gift.image} alt={gift.name} className="w-full h-full object-contain" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-8 h-8" style={{ color: 'rgba(36,28,20,0.25)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18" />
                          </svg>
                        </div>
                      )}

                      <span className="absolute top-2 right-2 flex items-center gap-1 backdrop-blur-sm text-[10px] font-semibold px-2 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.9)' }}>
                        {gift.url ? (
                          <>
                            <svg className="w-3 h-3" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                            <span style={{ color: C.garnet }}>رابط ذكي</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-3 h-3" style={{ color: C.muted }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            <span style={{ color: C.muted }}>يدوي</span>
                          </>
                        )}
                      </span>

                      {gift.status === 'reserved' && (
                        <span className="absolute top-2 left-2 flex items-center gap-1 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full" style={{ background: C.garnet }}>
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                          محجوز
                        </span>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-3.5 flex flex-col flex-1 text-right">
                      <p className="text-sm font-semibold line-clamp-2 mb-1 min-h-[2.5rem]" style={{ color: C.ink }}>
                        {gift.name}
                      </p>

                      {gift.price && (
                        <span className="text-sm font-semibold mb-3" style={{ color: C.ink }}>
                          {gift.price}
                        </span>
                      )}

                      <div className={`flex items-center gap-2 ${gift.price ? 'mt-auto' : 'mt-2'}`}>
                        {gift.url && (
                          <a
                            href={gift.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1 flex-1 text-xs font-semibold rounded-lg py-2 transition-all"
                            style={{ color: C.muted, border: `1px solid rgba(36,28,20,0.1)` }}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            شوف
                          </a>
                        )}

                        {!gift.url && (
                          <button
                            onClick={() => requestEdit(gift)}
                            disabled={gift.status === 'reserved'}
                            className="flex items-center justify-center gap-1 flex-1 text-xs font-semibold rounded-lg py-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                            style={{ color: C.garnet, border: `1px solid rgba(36,28,20,0.1)` }}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            بدل
                          </button>
                        )}

                        <button
                          onClick={() => requestDelete(gift.id)}
                          disabled={deletingId === gift.id || gift.status === 'reserved'}
                          className="flex items-center justify-center gap-1 flex-1 text-xs font-semibold rounded-lg py-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                          style={{ color: '#B91C1C', border: '1px solid rgba(185,28,28,0.2)' }}
                        >
                          {deletingId === gift.id ? (
                            <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                            </svg>
                          ) : (
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          )}
                      حذف
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-6 pt-5" style={{ borderTop: `1px solid rgba(36,28,20,0.08)` }}>
                <p className="text-xs" style={{ color: C.muted }}>
                  {gifts.length} كادو تزاد للائحة ديالك
                </p>
                <button
                  onClick={handleValidate}
                  disabled={validating || gifts.length === 0}
                  className="flex items-center gap-2 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all disabled:opacity-60"
                  style={{ background: C.garnet, boxShadow: '0 4px 12px rgba(122,30,41,0.25)' }}
                >
                  {validating ? (
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
تأكيد قائمتك
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* EDIT GIFT MODAL */}
      {editingGift && (
        <div dir="rtl" className="fixed inset-0 flex items-center justify-center z-50 px-4" style={{ background: 'rgba(20,15,10,0.5)' }} onClick={cancelEdit}>
          <div className="rounded-2xl shadow-xl max-w-md w-full p-6" style={{ background: '#fff' }} onClick={(e) => e.stopPropagation()}>
            <h3 className="font-arabic text-base font-bold mb-4" style={{ color: C.ink }}>بدل الكادو</h3>

            <div className="space-y-4 mb-5">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: C.ink }}>سمية الكادو</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => { setEditName(e.target.value); setEditError('') }}
                  className="w-full rounded-xl px-4 py-2.5 text-sm text-right focus:outline-none transition-all"
                  style={{ border: `1px solid rgba(36,28,20,0.15)`, background: C.cream, color: C.ink }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: C.ink }}>الثمن</label>
                <div className="flex items-center rounded-xl px-4 py-2.5 transition-all" style={{ border: `1px solid rgba(36,28,20,0.15)`, background: C.cream }}>
                  <span className="text-sm ml-2" style={{ color: C.muted }}>MAD</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 text-sm focus:outline-none bg-transparent text-right"
                    style={{ color: C.ink }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: C.ink }}>صورة المنتوج</label>
                <div
                  onClick={() => editFileInputRef.current?.click()}
                  className="h-[140px] border-2 border-dashed rounded-xl flex items-center justify-center cursor-pointer transition-all"
                  style={{ borderColor: 'rgba(36,28,20,0.2)', background: C.cream }}
                >
                  <input
                    ref={editFileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleEditImageChange}
                    className="hidden"
                  />
                  {editImagePreview ? (
                    <img src={editImagePreview} alt="Preview" className="max-h-[120px] rounded-lg object-contain" />
                  ) : (
                    <span className="text-xs font-semibold" style={{ color: C.garnet }}>تصفح الملفات</span>
                  )}
                </div>
                {editImageError && <p className="text-xs mt-1.5" style={{ color: C.garnet }}>{editImageError}</p>}
              </div>

              {editError && <p className="text-xs" style={{ color: C.garnet }}>{editError}</p>}
            </div>

            <div className="flex items-center justify-end gap-3">
              <button onClick={cancelEdit} className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-all" style={{ color: C.muted }}>
                إلغاء
              </button>
              <button
                onClick={handleSaveEdit}
                disabled={savingEdit || !editName.trim()}
                className="flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all disabled:opacity-60"
                style={{ background: C.garnet }}
              >
                {savingEdit && (
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                )}
                سجل التغييرات
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {confirmDeleteId && (
        <div dir="rtl" className="fixed inset-0 flex items-center justify-center z-50 px-4" style={{ background: 'rgba(20,15,10,0.5)' }} onClick={cancelDelete}>
          <div className="rounded-2xl shadow-xl max-w-sm w-full p-6" style={{ background: '#fff' }} onClick={(e) => e.stopPropagation()}>
            <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(185,28,28,0.1)' }}>
              <svg className="w-5 h-5" style={{ color: '#B91C1C' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="font-arabic text-base font-bold mb-1.5" style={{ color: C.ink }}>احذف الكادو؟</h3>
            <p className="text-sm mb-6" style={{ color: C.muted }}>
              {giftPendingDelete
                ? <>سيتم حذف <span className="font-semibold" style={{ color: C.ink }}>{giftPendingDelete.name}</span> من القائمة. لا يمكن التراجع عن هذا الإجراء.</>
                : 'لا يمكن التراجع عن هذا الإجراء.'}
            </p>
            <div className="flex items-center justify-end gap-3">
              <button onClick={cancelDelete} className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-all" style={{ color: C.muted }}>
                إلغاء
              </button>
              <button
                onClick={confirmDelete}
                disabled={deletingId === confirmDeleteId}
                className="flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all disabled:opacity-60"
                style={{ background: '#B91C1C' }}
              >
                {deletingId === confirmDeleteId && (
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                )}
                احذف الكادو
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}