'use client'

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] flex items-center justify-center px-4">
      <div className="text-center max-w-md">

        <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-[#2563FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </div>

        <h1 className="text-[80px] font-bold text-[#2563FF] leading-none mb-2">404</h1>
        <h2 className="text-xl font-bold text-[#111827] mb-3">Page not found</h2>
        <p className="text-[#98A2B3] text-sm leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 bg-[#2563FF] hover:bg-[#1D4ED8] text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-[0_4px_12px_rgba(37,99,255,0.2)] text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            Go to Dashboard
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 border border-[#D0D5DD] text-[#344054] font-semibold px-6 py-3 rounded-xl hover:bg-gray-50 transition-all text-sm"
          >
            Home
          </Link>
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          <div className="w-8 h-8 bg-[#2563FF] rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18"/>
            </svg>
          </div>
          <span className="text-[#2563FF] font-bold text-lg">PickMyGift</span>
        </div>
      </div>
    </div>
  )
}