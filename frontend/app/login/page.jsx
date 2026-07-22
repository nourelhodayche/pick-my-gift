'use client'

import Link from 'next/link'
import LoginFormFields from '@/components/auth/LoginFormFields'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex bg-[#F7F1E4]">
      <div className="hidden lg:block w-[52%] flex-shrink-0 p-5">
        <div className="relative w-full h-full rounded-3xl overflow-hidden bg-[#16332A]" style={{ minHeight: 'calc(100vh - 40px)' }}>
          <img src="/img-login.png" alt="Gifting moment" className="absolute inset-0 w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241C14]/80 via-transparent to-transparent" />
          <div className="absolute bottom-30 left-8 right-8">
            <div className="bg-[#F7F1E4]/15 backdrop-blur-md border border-[#E4C77E]/30 rounded-2xl p-6">
              <h2 className="text-[#FBF7ED] text-2xl font-bold mb-2">Effortless Gifting.</h2>
              <p className="text-[#FBF7ED]/75 text-sm leading-relaxed mb-5">
                Join thousands of people who use PickMyGift to transform group coordination into shared moments of delight.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 xl:px-20 py-12 bg-[#FBF7ED] lg:bg-[#F7F1E4]">
        <div className="max-w-[400px] w-full mx-auto">
          <div className="px-5 pt-6 pb-5 border-b border-[#C79A49]/30">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#E4C77E]/30 flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img src="/gift-removebg.png" alt="PickMyGift-logo" width={32} height={32} style={{ objectFit: 'contain' }} />
              </div>
              <span className="text-[20px] font-bold text-[#241C14] tracking-tight leading-none">PickMyGift</span>
            </Link>
          </div>

          <LoginFormFields />
        </div>
      </div>
    </div>
  )
}