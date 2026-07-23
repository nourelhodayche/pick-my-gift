'use client'

import { useForgotPassword } from '@/hooks/useForgotPassword'

const COLORS = {
  cream: '#F7F1E4',
  creamSoft: '#FBF7ED',
  ink: '#241C14',
  muted: '#6E6152',
  pine: '#16332A',
  garnet: '#7A1E29',
  garnetDark: '#440D14',
  gold: '#C79A49',
}

export default function ForgotPasswordFields({ onBackToLogin, onDone }) {
  const {
    step, email, setEmail, code, setCode, newPassword, setNewPassword,
    confirmPassword, setConfirmPassword, error, loading, resendCooldown,
    handleSendCode, handleResendCode, handleResetPassword,
  } = useForgotPassword({ onDone })

  const inputStyle = {
    width: '100%', fontSize: 14, border: `1px solid ${COLORS.gold}`, borderRadius: 10,
    padding: '11px 12px', outline: 'none', boxSizing: 'border-box',
    background: '#fff', color: COLORS.ink
  }

  if (step === 'success') {
    return (
      <div dir="rtl" className="w-full text-center py-4">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: 'rgba(22,51,42,0.12)' }}
        >
          <svg width="26" height="26" fill="none" stroke={COLORS.pine} strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-bold mb-1" style={{ color: COLORS.ink }}>
          تم تغيير كلمة المرور
        </h3>
        <p className="text-sm" style={{ color: COLORS.muted }}>
          يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة
        </p>
      </div>
    )
  }

  if (step === 'reset') {
    return (
      <div dir="rtl" className="w-full">
        <p className="text-sm mb-4" style={{ color: COLORS.muted }}>
          أرسلنا رمزًا مكونًا من 6 أرقام إلى <strong style={{ color: COLORS.ink }}>{email}</strong>
        </p>

        {error && (
          <div
            className="text-sm rounded-xl px-4 py-3 mb-4"
            style={{ background: 'rgba(122,30,41,0.1)', border: `1px solid rgba(122,30,41,0.2)`, color: COLORS.garnetDark }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleResetPassword} className="space-y-4">
          <input
            autoFocus
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="000000"
            inputMode="numeric"
            style={{
              ...inputStyle, textAlign: 'center', fontSize: 20, fontWeight: 700,
              letterSpacing: 6, direction: 'ltr'
            }}
          />

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: COLORS.ink }}>
              كلمة المرور الجديدة
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="8 أحرف على الأقل"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: COLORS.ink }}>
              تأكيد كلمة المرور
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="أعد كتابة كلمة المرور"
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white font-semibold py-2.5 rounded-xl transition-all"
            style={{ background: COLORS.garnet, opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'جارٍ التحديث...' : 'تحديث كلمة المرور'}
          </button>
        </form>

        <button
          type="button"
          onClick={handleResendCode}
          disabled={resendCooldown > 0 || loading}
          className="w-full text-center text-sm font-semibold py-3 transition-colors"
          style={{ color: resendCooldown > 0 || loading ? COLORS.muted : COLORS.garnet }}
        >
          {resendCooldown > 0 ? `إعادة الإرسال بعد ${resendCooldown} ثانية` : 'إعادة إرسال الرمز'}
        </button>
      </div>
    )
  }

  // step === 'email'
  return (
    <div dir="rtl" className="w-full">
      <p className="text-sm mb-5" style={{ color: COLORS.muted }}>
        أدخل بريدك الإلكتروني وسنرسل لك رمزًا لإعادة تعيين كلمة المرور
      </p>

      {error && (
        <div
          className="text-sm rounded-xl px-4 py-3 mb-4"
          style={{ background: 'rgba(122,30,41,0.1)', border: `1px solid rgba(122,30,41,0.2)`, color: COLORS.garnetDark }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSendCode} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: COLORS.ink }}>
            البريد الإلكتروني
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            style={{ ...inputStyle, textAlign: 'left', direction: 'ltr' }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full text-white font-semibold py-2.5 rounded-xl transition-all"
          style={{ background: COLORS.garnet, opacity: loading ? 0.7 : 1 }}
        >
          {loading ? 'جارٍ الإرسال...' : 'إرسال رمز التحقق'}
        </button>
      </form>

      <button
        type="button"
        onClick={onBackToLogin}
        className="w-full text-center text-sm font-semibold py-4 transition-colors"
        style={{ color: COLORS.garnet }}
      >
        العودة لتسجيل الدخول
      </button>
    </div>
  )
}