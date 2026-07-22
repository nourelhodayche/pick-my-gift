'use client'

import Link from 'next/link'
import { useRegisterForm } from '@/hooks/useRegisterForm'
import GoogleButton from './GoogleButton'

export default function RegisterFormFields({ onSuccess, onSwitchToLogin }) {
  const {
    step, form, otp, setOtp, showPassword, setShowPassword, agreed, setAgreed,
    error, loading, resendCooldown, maxDob,
    handleChange, handleSubmit, handleVerifyOtp, handleResendOtp, handleGoogleRegister,
  } = useRegisterForm({ onSuccess })

  if (step === 'otp') {
    return (
      <div className="w-full">
        <p className="text-sm text-[#6E6152] mb-5">
          We sent a 6-digit code to <strong className="text-[#241C14]">{form.email}</strong>
        </p>

        {error && (
          <div className="bg-[#7A1E29]/10 border border-[#7A1E29]/20 text-[#440D14] text-sm rounded-xl px-4 py-3 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <input
            autoFocus
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="000000"
            inputMode="numeric"
            className="w-full text-center text-2xl font-bold tracking-[0.5em] px-4 py-3 border border-[#C79A49]/40 rounded-xl text-[#241C14] placeholder-[#6E6152]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#7A1E29] hover:bg-[#440D14] active:bg-[#440D14] text-white font-semibold py-2.5 rounded-xl transition-all duration-150 shadow-sm disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Verifying...
              </>
            ) : 'Confirm'}
          </button>
        </form>

        <button
          type="button"
          onClick={handleResendOtp}
          disabled={resendCooldown > 0 || loading}
          className={`w-full text-center text-sm font-semibold py-3 transition-colors ${
            resendCooldown > 0 || loading ? 'text-[#6E6152] cursor-default' : 'text-[#7A1E29] hover:text-[#440D14]'
          }`}
        >
          {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : 'Resend code'}
        </button>
      </div>
    )
  }

  return (
    <div className="w-full">
      <GoogleButton onClick={handleGoogleRegister} />

      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-[#C79A49]/30" />
        <span className="text-[11px] text-[#6E6152] font-medium tracking-[0.08em] uppercase">or continue with email</span>
        <div className="flex-1 h-px bg-[#C79A49]/30" />
      </div>

      {error && (
        <div className="bg-[#7A1E29]/10 border border-[#7A1E29]/20 text-[#440D14] text-sm rounded-xl px-4 py-3 mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#241C14] mb-1.5">Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            className="w-full px-4 py-2.5 border border-[#C79A49]/40 rounded-xl text-sm text-[#241C14] placeholder-[#6E6152]/60 bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#241C14] mb-1.5">Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@example.com"
            required
            className="w-full px-4 py-2.5 border border-[#C79A49]/40 rounded-xl text-sm text-[#241C14] placeholder-[#6E6152]/60 bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#241C14] mb-1.5">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+212 6XX XXX XXX"
            required
            className="w-full px-4 py-2.5 border border-[#C79A49]/40 rounded-xl text-sm text-[#241C14] placeholder-[#6E6152]/60 bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-[#241C14] mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full px-4 py-2.5 border border-[#C79A49]/40 rounded-xl text-sm text-[#241C14] placeholder-[#6E6152]/60 bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6152] hover:text-[#241C14]"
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
          <div>
            <label className="block text-sm font-medium text-[#241C14] mb-1.5">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full px-4 py-2.5 border border-[#C79A49]/40 rounded-xl text-sm text-[#241C14] placeholder-[#6E6152]/60 bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#241C14] mb-1.5">Date of Birth</label>
          <input
            type="date"
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={handleChange}
            max={maxDob}
            required
            className="w-full px-4 py-2.5 border border-[#C79A49]/40 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#7A1E29]/20 focus:border-[#7A1E29] transition-all"
            style={{ color: form.dateOfBirth ? '#241C14' : '#6E6152' }}
          />
        </div>

        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="agree"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-4 h-4 rounded border-[#C79A49]/50 text-[#7A1E29] focus:ring-[#7A1E29] mt-0.5"
          />
          <label htmlFor="agree" className="text-sm text-[#6E6152] leading-relaxed">
            I agree to the{' '}
            <span className="text-[#7A1E29] cursor-pointer hover:underline font-medium">Terms of Service</span>
            {' '}and{' '}
            <span className="text-[#7A1E29] cursor-pointer hover:underline font-medium">Privacy Policy</span>.
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#7A1E29] hover:bg-[#440D14] active:bg-[#440D14] text-white font-semibold py-2.5 rounded-xl transition-all duration-150 shadow-sm disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Sending code...
            </>
          ) : 'Create Account →'}
        </button>
      </form>

      <p className="text-center text-sm text-[#6E6152] mt-5">
        Already have an account?{' '}
        {onSwitchToLogin ? (
          <button onClick={onSwitchToLogin} className="text-[#7A1E29] font-semibold hover:text-[#440D14] transition-colors">Log in</button>
        ) : (
          <Link href="/login" className="text-[#7A1E29] font-semibold hover:text-[#440D14] transition-colors">Log in</Link>
        )}
      </p>
    </div>
  )
}