'use client'

import Link from 'next/link'
import { useLoginForm } from '@/hooks/useLoginForm'
import GoogleButton from './GoogleButton'

export default function LoginFormFields({ onSuccess, onSwitchToRegister }) {
  const {
    form, showPassword, setShowPassword, error, loading,
    handleChange, handleSubmit, handleGoogleLogin,
  } = useLoginForm({ onSuccess })

  return (
    <div dir="rtl" className="w-full">
      <GoogleButton onClick={handleGoogleLogin} />

      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-[#C79A49]/30" />
        <span className="text-[11px] text-[#6E6152] font-medium tracking-[0.08em]">أو تابع عبر البريد الإلكتروني</span>
        <div className="flex-1 h-px bg-[#C79A49]/30" />
      </div>

      {error && (
        <div className="bg-[#7A1E29]/10 border border-[#7A1E29]/20 text-[#440D14] text-sm rounded-xl px-4 py-3 mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#241C14] mb-1.5">البريد الإلكتروني</label>
          <div className="relative">
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
              <svg className="w-4 h-4 text-[#6E6152]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="alex@example.com"
              required
              className="w-full pr-10 pl-4 py-2.5 border border-[#C79A49]/40 rounded-xl text-sm text-[#241C14] placeholder-[#6E6152]/60 bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all text-right"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-sm font-medium text-[#241C14]">كلمة المرور</label>
                        <span className="text-sm text-[#7A1E29] cursor-pointer hover:text-[#440D14] font-medium">هل نسيت كلمة المرور؟</span>
          </div>
          <div className="relative">
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
              <svg className="w-4 h-4 text-[#6E6152]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full pr-10 pl-12 py-2.5 border border-[#C79A49]/40 rounded-xl text-sm text-[#241C14] placeholder-[#6E6152]/60 bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all text-right"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E6152] hover:text-[#241C14] transition-colors"
            >
              {showPassword ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21"/>
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#7A1E29] hover:bg-[#440D14] active:bg-[#440D14] text-white font-semibold py-2.5 rounded-xl transition-all duration-150 shadow-sm disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              جارٍ تسجيل الدخول...
            </span>
          ) : 'تسجيل الدخول'}
        </button>
      </form>

      <p className="text-center text-sm text-[#6E6152] mt-6">
        ليس لديك حساب؟{' '}
        {onSwitchToRegister ? (
          <button onClick={onSwitchToRegister} className="text-[#7A1E29] font-semibold hover:text-[#440D14] transition-colors">
            إنشاء حساب جديد
          </button>
        ) : (
          <Link href="/register" className="text-[#7A1E29] font-semibold hover:text-[#440D14] transition-colors">
            إنشاء حساب جديد
          </Link>
        )}
      </p>
    </div>
  )
}