'use client'

import Link from 'next/link'
import RegisterFormFields from '@/components/auth/RegisterFormFields'

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#F7F1E4]">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex bg-[#FBF7ED] rounded-3xl overflow-hidden shadow-sm border border-[#C79A49]/30">
          <div className="hidden lg:flex lg:w-[45%] flex-col justify-between p-10 bg-gradient-to-br from-[#16332A] to-[#20493B]">
            <Link href="/" className="flex items-center gap-3 group">
              <img src="/gift-removebg.png" alt="PickMyGift-logo" width={32} height={32} style={{ objectFit: 'contain' }} />
              <span className="text-[20px] font-bold text-[#FBF7ED] tracking-tight leading-none">PickMyGift</span>
            </Link>
            <div>
              <h2 className="text-[26px] font-bold text-[#FBF7ED] leading-tight mb-3">
                Effortless coordination for the moments that matter.
              </h2>
              <p className="text-[#FBF7ED]/70 text-sm leading-relaxed mb-7">
                Join 50,000+ organizers who have transformed group gifting into a seamless celebration.
              </p>
            </div>
            <img src="/img-register.png" alt="Gift box" className="rounded-2xl object-cover w-full h-44 mt-8 border border-[#E4C77E]/30" />
          </div>

          <div className="flex-1 p-10">
            <h1 className="text-[26px] font-bold text-[#241C14] mb-1">Create an account</h1>
            <p className="text-[#6E6152] text-sm mb-6">Start planning your next event in minutes.</p>
            <RegisterFormFields />
          </div>
        </div>
      </div>
    </div>
  )
}