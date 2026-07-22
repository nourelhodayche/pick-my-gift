'use client'

import { usePageTitleValue } from './PageTitleContext'
import { C } from '@/lib/theme'

export default function TopBar({ children, onMenuClick }) {
  const title = usePageTitleValue()

  return (
    <header
      dir="rtl"
      className="h-16 flex items-center justify-between px-4 md:px-8 flex-shrink-0 sticky top-0 z-30"
      style={{ background: C.creamSoft, borderBottom: `1px solid rgba(36,28,20,0.08)` }}
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* Bouton burger — mobile uniquement */}
        <button
          onClick={onMenuClick}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl"
          style={{ border: `1px solid rgba(36,28,20,0.08)` }}
          aria-label="Ouvrir le menu"
        >
          <svg className="w-5 h-5" style={{ color: C.muted }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <h1 className="font-arabic text-[16px] md:text-[18px] font-bold tracking-tight truncate" style={{ color: C.ink }}>
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        {children}
      </div>
    </header>
  )
}