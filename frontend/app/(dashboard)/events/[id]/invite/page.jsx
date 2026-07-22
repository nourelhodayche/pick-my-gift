'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import api from '@/lib/api'
import Link from 'next/link'
import { usePageTitle } from '@/components/layout/PageTitleContext'
import { C } from '@/lib/theme'

export default function InvitePage() {
  const { id } = useParams()
  const router = useRouter()
  const [event, setEvent] = useState(null)
  const [token, setToken] = useState('')
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(true)

  usePageTitle(event ? `دعوة — ${event.title}` : 'كايتحمل...')

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await api.get(`/api/events/${id}`)
        setEvent(res.data)
        const t = res.data?.invitation?.token
        if (t) setToken(t)
      } catch {
        router.push('/dashboard')
      } finally {
        setLoading(false)
      }
    }
    fetchEvent()
  }, [id])

  const inviteLink = token
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}/invite/${token}`
    : ''

  const handleCopy = () => {
    if (!inviteLink) return
    navigator.clipboard.writeText(inviteLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`نتا مدعو ل ${event?.title}! شوف ليستة الكادوات و حجز واحد من هنا: ${inviteLink}`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  const handleEmail = () => {
    const subject = encodeURIComponent(`نتا مدعو ل ${event?.title}!`)
    const body = encodeURIComponent(`سلام!\n\nنتا مدعو ل ${event?.title}.\n\nشوف ليستة الكادوات و حجز واحد من هنا:\n${inviteLink}\n\nنتلاقاو تما!`)
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank')
  }

  const [instagramCopied, setInstagramCopied] = useState(false)

  const handleFacebook = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(inviteLink)}`
    window.open(fbUrl, '_blank', 'width=600,height=400')
  }

  const handleInstagram = () => {
    if (!inviteLink) return
    navigator.clipboard.writeText(inviteLink)
    setInstagramCopied(true)
    setTimeout(() => setInstagramCopied(false), 3000)
  }

  if (loading) return (
    <div dir="rtl" className="h-screen overflow-hidden flex items-center justify-center" style={{ background: C.cream }}>
      <div className="flex flex-col items-center gap-3">
        <svg className="animate-spin h-6 w-6" style={{ color: C.garnet }} viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
        <p className="text-sm" style={{ color: C.muted }}>كايتحمل...</p>
      </div>
    </div>
  )

  return (
    <div dir="rtl" className="h-screen overflow-hidden flex flex-col items-center justify-center px-4 py-3 sm:py-5" style={{ background: C.cream }}>

      {/* Header */}
      <div className="text-center mb-3 sm:mb-5 max-w-xl w-full">
        <div
          className="inline-flex items-center gap-1.5 text-[9px] sm:text-[11px] font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full mb-2 sm:mb-3 uppercase tracking-wide max-w-full"
          style={{ background: 'rgba(22,51,42,0.1)', color: C.pine }}
        >
          <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
          </svg>
          <span className="whitespace-normal text-center">تم إنشاء مناسبتك بنجاح</span>
        </div>
        <h1 className="font-arabic text-[18px] sm:text-[24px] md:text-[28px] font-bold tracking-tight leading-tight mb-1.5 sm:mb-2" style={{ color: C.ink }}>
          شارك رابط مناسبتك مع المدعوين
        </h1>
        <p className="hidden sm:block text-[13px] leading-relaxed" style={{ color: C.muted }}>
          بمجرد ما تشارك الرابط، يقدرو الصحاب والعائلة يشوفو المناسبة، يطلعو على لائحة الهدايا، ويحجزو الهدية اللي اختارو.
        </p>
      </div>

      {/* Card */}
      <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 w-full max-w-lg" style={{ background: C.creamSoft, border: `1px solid rgba(36,28,20,0.08)`, boxShadow: '0 4px 24px rgba(36,28,20,0.06)' }}>

        {/* Icon */}
        <div className="flex justify-center mb-2 sm:mb-4">
          <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center" style={{ background: 'rgba(122,30,41,0.1)' }}>
            <svg className="w-5 h-5 sm:w-7 sm:h-7" style={{ color: C.garnet }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
            </svg>
          </div>
        </div>

        <h2 className="font-arabic text-center text-[15px] sm:text-lg font-bold mb-0.5 sm:mb-1" style={{ color: C.ink }}>رابط مناسبتك</h2>
        <p className="hidden sm:block text-center text-[13px] mb-4" style={{ color: C.muted }}>
          أي واحد عندو هاد الرابط يقدر يشوف تفاصيل المناسبة، يطّلع على لائحة الهدايا، ويحجز الهدية اللي اختار باش ما يكونش فيها تكرار.
        </p>

        {/* Link input */}
        <div className="flex items-center gap-2 rounded-xl px-3 sm:px-4 py-2 sm:py-3 mb-3 sm:mb-4" style={{ border: `1px solid rgba(36,28,20,0.15)`, background: C.cream }}>
          <span className="flex-1 min-w-0 text-[12px] sm:text-sm truncate font-medium" style={{ color: C.ink }}>
            {inviteLink || 'كايتصاوب الرابط...'}
          </span>
          <button
            onClick={handleCopy}
            className="flex-shrink-0 transition-colors"
            style={{ color: C.garnet }}
          >
            {copied ? (
              <svg className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: C.pine }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
              </svg>
            ) : (
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
              </svg>
            )}
          </button>
        </div>

        {/* Copy button */}
        <div className="flex gap-3 mb-3 sm:mb-4">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 text-white text-[12px] sm:text-sm font-semibold py-2 sm:py-2.5 rounded-xl transition-all"
            style={{ background: C.garnet, boxShadow: '0 4px 12px rgba(122,30,41,0.25)' }}
          >
            {copied ? (
              <>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                </svg>
                تم النسخ!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                </svg>
                نسخ رابط الدعوة
              </>
            )}
          </button>
        </div>

        {/* Share icons row */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-5 pt-2 sm:pt-3 relative" style={{ borderTop: `1px solid rgba(36,28,20,0.08)` }}>
          <button
            onClick={handleWhatsApp}
            className="flex flex-col items-center gap-1 sm:gap-1.5 transition-colors"
            style={{ color: C.muted }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors" style={{ border: `1px solid rgba(36,28,20,0.1)` }}>
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </div>
            <span className="text-[10px] sm:text-xs font-medium">واتساب</span>
          </button>

          <button
            onClick={handleFacebook}
            className="flex flex-col items-center gap-1 sm:gap-1.5 transition-colors"
            style={{ color: C.muted }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors" style={{ border: `1px solid rgba(36,28,20,0.1)` }}>
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </div>
            <span className="text-[10px] sm:text-xs font-medium">فيسبوك</span>
          </button>

          <button
            onClick={handleInstagram}
            className="flex flex-col items-center gap-1 sm:gap-1.5 transition-colors"
            style={{ color: C.muted }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors" style={{ border: `1px solid rgba(36,28,20,0.1)` }}>
              {instagramCopied ? (
                <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" style={{ color: C.pine }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                </svg>
              ) : (
                <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              )}
            </div>
            <span className="text-[10px] sm:text-xs font-medium">
              {instagramCopied ? 'تنسخ!' : 'انستغرام'}
            </span>
          </button>

          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: event?.title, url: inviteLink })
              }
            }}
            className="flex flex-col items-center gap-1 sm:gap-1.5 transition-colors"
            style={{ color: C.muted }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors" style={{ border: `1px solid rgba(36,28,20,0.1)` }}>
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
              </svg>
            </div>
            <span className="text-[10px] sm:text-xs font-medium">آخرين</span>
          </button>
        </div>

        {instagramCopied && (
          <div className="absolute left-1/2 -translate-x-1/2 mt-2 text-white text-[10px] sm:text-xs font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg shadow-lg whitespace-nowrap z-10" style={{ background: C.ink }}>
            تنسخ الرابط! لصقو فبيو ديالك على انستغرام.
          </div>
        )}
      </div>

      {/* Security note */}
      <div className="flex items-center gap-2 mt-3 sm:mt-4 text-[10px] sm:text-xs" style={{ color: C.muted }}>
        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
        </svg>
        كل التفاعلات ديال المدعوين خاصة و آمنة.
      </div>
    </div>
  )
}