'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import LoginFormFields from './LoginFormFields'
import RegisterFormFields from './RegisterFormFields'

// mode: 'login' | 'register' | null
export default function AuthSheet({ mode, onClose, eventContext }) {
  const router = useRouter()
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  // createPortal a besoin du DOM, donc on attend le montage côté client
  useEffect(() => {
    setMounted(true)
  }, [])

  // petite animation d'entrée : on monte le composant fermé, puis on l'ouvre au frame suivant
  useEffect(() => {
    if (mode) {
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }
  }, [mode])

  const handleClose = () => {
    setVisible(false)
    setTimeout(() => onClose?.(), 200) // laisse l'animation de sortie se terminer
  }

  const handleSuccess = (redirectTo) => {
    setVisible(false)
    setTimeout(() => router.push(redirectTo), 150)
  }

  if (!mode || !mounted) return null

  return createPortal(
    <div dir="rtl" className="fixed inset-0 z-50 flex items-end lg:items-center lg:justify-center">
      {/* Overlay */}
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-[#241C14]/50 backdrop-blur-sm transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel : bottom-sheet sur mobile, modal centrée sur desktop */}
      <div
        className={`relative w-full bg-[#FBF7ED] shadow-2xl transition-all duration-200 ease-out
          rounded-t-3xl px-6 pt-3 pb-8 max-h-[92vh] overflow-y-auto
          lg:rounded-3xl lg:w-full lg:max-w-[440px] lg:px-10 lg:py-10 lg:max-h-[85vh]
          ${visible ? 'translate-y-0 opacity-100' : 'translate-y-full lg:translate-y-4 opacity-0 lg:opacity-0'}
        `}
      >
        {/* Drag handle — visible mobile uniquement */}
        <div className="flex justify-center lg:hidden mb-4">
          <div className="w-10 h-1.5 bg-[#C79A49]/40 rounded-full" />
        </div>

        {/* Bouton fermer — desktop uniquement (mobile: swipe/tap overlay) */}
        <button
          onClick={handleClose}
          className="hidden lg:flex absolute top-5 left-5 w-8 h-8 items-center justify-center rounded-full text-[#6E6152] hover:bg-[#F7F1E4] hover:text-[#241C14] transition-colors"
          aria-label="إغلاق"
        >
          ✕
        </button>

        {/* Badge de contexte (événement déjà choisi en Section 4) */}
        {eventContext && (
          <div className="inline-flex items-center gap-1.5 bg-[#E4C77E]/30 text-[#440D14] text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            {eventContext}
          </div>
        )}

        <h1 className="text-2xl font-bold text-[#241C14] mb-1">
          {mode === 'login' ? 'مرحبًا بعودتك' : 'أنشئ حسابًا'}
        </h1>
        <p className="text-[#6E6152] text-sm mb-6">
          {mode === 'login' ? 'سجّل الدخول للمتابعة' : 'ابدأ بتنظيم مناسبتك القادمة خلال دقائق.'}
        </p>

        {mode === 'login' ? (
          <LoginFormFields
            onSuccess={handleSuccess}
            onSwitchToRegister={() => router.push('/register')}
          />
        ) : (
          <RegisterFormFields
            onSuccess={handleSuccess}
            onSwitchToLogin={() => router.push('/login')}
          />
        )}
      </div>
    </div>,
    document.body
  )
}