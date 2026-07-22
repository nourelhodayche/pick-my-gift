'use client'

import { useState, useEffect } from 'react'

// Palette
const COLORS = {
  cream: '#F7F1E4',
  creamSoft: '#FBF7ED',
  ink: '#241C14',
  muted: '#6E6152',
  pine: '#16332A',
  pineLight: '#20493B',
  garnet: '#7A1E29',
  garnetDark: '#440D14',
  gold: '#C79A49',
  goldLight: '#E4C77E'
}

const TYPE_META = {
  birthday: {
    label: 'عيد ميلاد',
    suggestedTitle: 'عيد ميلادي',
    bg: COLORS.goldLight, color: COLORS.garnetDark,
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8V4m0 0a1 1 0 100-2 1 1 0 000 2zm-7 8h14a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1v-7a1 1 0 011-1zm0 0V9a3 3 0 013-3h8a3 3 0 013 3v3"/>
      </svg>
    )
  },
  wedding: {
    label: 'زفاف',
    suggestedTitle: 'حفل زفافنا',
    bg: COLORS.cream, color: COLORS.garnet,
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    )
  },
  'baby-shower': {
    label: 'استقبال المولود',
    suggestedTitle: 'حفل استقبال مولودي',
    bg: COLORS.creamSoft, color: COLORS.pine,
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 10h.01M15 10h.01M9 15c.5 1 1.7 1.6 3 1.6s2.5-.6 3-1.6"/>
      </svg>
    )
  },
  graduation: {
    label: 'تخرج',
    suggestedTitle: 'حفل تخرجي',
    bg: COLORS.goldLight, color: COLORS.pineLight,
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.42A12.02 12.02 0 0121 15.5V19M12 14l-6.16-3.42A12.02 12.02 0 003 15.5V19"/>
      </svg>
    )
  },
  christmas: {
    label: 'عيد الميلاد المجيد',
    suggestedTitle: 'احتفالي بعيد الميلاد',
    bg: COLORS.cream, color: COLORS.garnet,
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="4" y="10" width="16" height="10" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 14h16M12 10V6m-3 4a3 3 0 013-6 3 3 0 013 6"/>
      </svg>
    )
  },
  other: {
    label: 'أخرى',
    suggestedTitle: 'مناسبتي',
    bg: COLORS.creamSoft, color: COLORS.muted,
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8m-4-4h8"/>
      </svg>
    )
  }
}

const API_URL = 'http://localhost:5000'

export default function EventCreateModal({ eventType, onClose }) {
  const meta = TYPE_META[eventType] || TYPE_META.other

  const [isMobile, setIsMobile] = useState(false)
  const [step, setStep] = useState('form')       // 'form' | 'otp' | 'success'
  const [title, setTitle] = useState(meta.suggestedTitle)
  const [editingTitle, setEditingTitle] = useState(false)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [resendCooldown, setResendCooldown] = useState(0)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    if (resendCooldown <= 0) return
    const t = setTimeout(() => setResendCooldown(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [resendCooldown])

  const calculateAge = (dobStr) => {
    const birthDate = new Date(dobStr)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const m = today.getMonth() - birthDate.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--
    return age
  }

  const handleGoogleAuth = () => {
    sessionStorage.setItem('pendingEvent', JSON.stringify({ title, eventType }))
    window.location.href = `${API_URL}/api/auth/google`
  }

  const handleSendOtp = async () => {
    if (!name.trim()) return setErrorMsg('الاسم مطلوب')
    if (!email.includes('@')) return setErrorMsg('يرجى إدخال بريد إلكتروني صحيح')
    if (phone.trim().length < 9) return setErrorMsg('يرجى إدخال رقم هاتف صحيح')
    if (password.length < 8) return setErrorMsg('يجب أن تتكون كلمة المرور من 8 أحرف على الأقل')
    if (!dateOfBirth) return setErrorMsg('يرجى اختيار تاريخ الميلاد')
    if (calculateAge(dateOfBirth) < 13) return setErrorMsg('يجب أن يكون عمرك 13 سنة على الأقل')

    setErrorMsg('')
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/auth/otp/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password, dateOfBirth })
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'تعذر إرسال الرمز')
        return
      }
      setStep('otp')
      setResendCooldown(30)
    } catch (err) {
      setErrorMsg('خطأ في الشبكة، يرجى المحاولة مرة أخرى')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setErrorMsg('أدخل الرمز المكون من 6 أرقام')
      return
    }
    setErrorMsg('')
    setLoading(true)
    try {
      const verifyRes = await fetch(`${API_URL}/api/auth/otp/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otp })
      })
      const verifyData = await verifyRes.json()
      if (!verifyRes.ok) {
        setErrorMsg(verifyData.error || 'رمز غير صالح أو منتهي الصلاحية')
        return
      }

      localStorage.setItem('token', verifyData.token)

      const eventRes = await fetch(`${API_URL}/api/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${verifyData.token}`
        },
        body: JSON.stringify({ title, eventType })
      })
      const eventData = await eventRes.json()
      if (!eventRes.ok) {
        setErrorMsg('تم إنشاء الحساب، لكن فشل إنشاء المناسبة.')
        return
      }

      setStep('success')
      setTimeout(() => {
        window.location.href = `/events/${eventData.id}/gifts`
      }, 1200)
    } catch (err) {
      setErrorMsg('خطأ في الشبكة، يرجى المحاولة مرة أخرى')
    } finally {
      setLoading(false)
    }
  }

  const fieldLabel = { fontSize: 13, fontWeight: 600, color: COLORS.ink, marginBottom: 6, display: 'block' }
  const fieldInput = {
    width: '100%', fontSize: 14, border: `1px solid ${COLORS.gold}`, borderRadius: 10,
    padding: '11px 12px', outline: 'none', boxSizing: 'border-box', marginBottom: 14,
    background: '#fff', color: COLORS.ink, textAlign: 'right'
  }

  const maxDob = new Date(Date.now() - 13 * 365.25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  return (
    <div
      onClick={onClose}
      dir="rtl"
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(36,28,20,0.55)',
        display: 'flex',
        alignItems: isMobile ? 'flex-end' : 'center',
        justifyContent: 'center',
        animation: 'fadeIn 0.2s ease',
        fontFamily: "'Segoe UI', Tahoma, Arial, sans-serif"
      }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.96) } to { opacity: 1; transform: scale(1) } }
        @keyframes slideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }

        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #fff inset !important;
          -webkit-text-fill-color: ${COLORS.ink} !important;
          transition: background-color 9999s ease-in-out 0s;
        }
      `}</style>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: COLORS.creamSoft,
          width: isMobile ? '100%' : 420,
          maxWidth: '100%',
          maxHeight: isMobile ? '92vh' : '85vh',
          overflowY: 'auto',
          borderRadius: isMobile ? '24px 24px 0 0' : 20,
          padding: '28px 24px',
          boxShadow: '0 24px 60px rgba(36,28,20,0.35)',
          animation: isMobile ? 'slideUp 0.25s ease' : 'scaleIn 0.2s ease'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 4 }}>
          <button
            onClick={onClose}
            aria-label="إغلاق"
            style={{
              background: COLORS.cream, border: 'none', borderRadius: 10,
              width: 32, height: 32, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <svg width="16" height="16" fill="none" stroke={COLORS.muted} strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {step === 'success' ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%', background: COLORS.pineLight + '22',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <svg width="28" height="28" fill="none" stroke={COLORS.pine} strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.ink, margin: '0 0 4px' }}>
              تم إنشاء المناسبة
            </h3>
            <p style={{ fontSize: 14, color: COLORS.muted, margin: 0 }}>جارٍ تحويلك إلى مناسبتك...</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: meta.bg, color: meta.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {meta.icon}
              </div>
              <span style={{ fontSize: 15, fontWeight: 700, color: COLORS.ink }}>{meta.label}</span>
            </div>

            <div style={{ marginBottom: 22 }}>
              {editingTitle ? (
                <input
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onBlur={() => setEditingTitle(false)}
                  style={{
                    width: '100%', fontSize: 15, fontWeight: 600, color: COLORS.ink,
                    border: `1px solid ${COLORS.garnet}`, borderRadius: 10,
                    padding: '10px 12px', outline: 'none', boxSizing: 'border-box',
                    background: '#fff', textAlign: 'right'
                  }}
                />
              ) : (
                <div
                  onClick={() => setEditingTitle(true)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    border: `1px solid ${COLORS.cream}`, borderRadius: 10,
                    padding: '10px 12px', cursor: 'pointer', background: COLORS.cream
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.ink }}>{title}</span>
                  <svg width="15" height="15" fill="none" stroke={COLORS.muted} strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                  </svg>
                </div>
              )}
            </div>

            {step === 'form' && (
              <>
                <button
                  onClick={handleGoogleAuth}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                    background: '#fff', color: COLORS.ink, fontWeight: 600, fontSize: 14,
                    border: `1px solid ${COLORS.gold}`, borderRadius: 12,
                    padding: '12px 16px', cursor: 'pointer', marginBottom: 18
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  المتابعة باستخدام Google
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '0 0 18px' }}>
                  <div style={{ flex: 1, height: 1, background: COLORS.gold }} />
                  <span style={{ fontSize: 12, color: COLORS.muted }}>أو أدخل بياناتك</span>
                  <div style={{ flex: 1, height: 1, background: COLORS.gold }} />
                </div>

                <label style={fieldLabel}>الاسم الكامل</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك الكامل" style={fieldInput} />

                <label style={fieldLabel}>البريد الإلكتروني</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" style={{ ...fieldInput, textAlign: 'left', direction: 'ltr' }} />

                <label style={fieldLabel}>رقم الهاتف</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+212 6XX XXX XXX" style={{ ...fieldInput, textAlign: 'left', direction: 'ltr' }} />

                <label style={fieldLabel}>كلمة المرور</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="8 أحرف على الأقل" style={fieldInput} />

                <label style={fieldLabel}>تاريخ الميلاد</label>
                <input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  max={maxDob}
                  style={{ ...fieldInput, marginBottom: 8, color: dateOfBirth ? COLORS.ink : COLORS.muted, textAlign: 'left', direction: 'ltr' }}
                />

                {errorMsg && <p style={{ fontSize: 13, color: COLORS.garnetDark, margin: '0 0 8px' }}>{errorMsg}</p>}

                <button
                  onClick={handleSendOtp}
                  disabled={loading}
                  style={{
                    width: '100%', background: COLORS.garnet, color: '#fff', fontWeight: 600, fontSize: 14,
                    border: 'none', borderRadius: 12, padding: '12px 16px',
                    cursor: loading ? 'default' : 'pointer', opacity: loading ? 0.7 : 1, marginTop: 4
                  }}
                >
                  {loading ? 'جارٍ الإرسال...' : 'إنشاء حساب وتأكيد البريد الإلكتروني'}
                </button>
              </>
            )}

            {step === 'otp' && (
              <>
                <p style={{ fontSize: 13, color: COLORS.muted, margin: '0 0 14px' }}>
                  أرسلنا رمزًا مكونًا من 6 أرقام إلى <strong style={{ color: COLORS.ink }}>{email}</strong>
                </p>
                <input
                  autoFocus
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  inputMode="numeric"
                  style={{
                    width: '100%', fontSize: 22, fontWeight: 700, letterSpacing: 8, textAlign: 'center',
                    border: `1px solid ${COLORS.gold}`, borderRadius: 10,
                    padding: '12px', outline: 'none', boxSizing: 'border-box', marginBottom: 8,
                    background: '#fff', color: COLORS.ink, direction: 'ltr'
                  }}
                />
                {errorMsg && <p style={{ fontSize: 13, color: COLORS.garnetDark, margin: '0 0 8px' }}>{errorMsg}</p>}

                <button
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  style={{
                    width: '100%', background: COLORS.garnet, color: '#fff', fontWeight: 600, fontSize: 14,
                    border: 'none', borderRadius: 12, padding: '12px 16px',
                    cursor: loading ? 'default' : 'pointer', opacity: loading ? 0.7 : 1, marginTop: 4
                  }}
                >
                  {loading ? 'جارٍ التحقق...' : 'تأكيد'}
                </button>

                <button
                  onClick={handleSendOtp}
                  disabled={resendCooldown > 0}
                  style={{
                    width: '100%', background: 'transparent', color: resendCooldown > 0 ? COLORS.muted : COLORS.garnet,
                    fontWeight: 600, fontSize: 13, border: 'none', padding: '12px 0', cursor: resendCooldown > 0 ? 'default' : 'pointer'
                  }}
                >
                  {resendCooldown > 0 ? `إعادة الإرسال بعد ${resendCooldown} ثانية` : 'إعادة إرسال الرمز'}
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}