'use client'

import { Suspense, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { setAuth } from '@/lib/auth'

const API_URL = 'http://localhost:5000'

function AuthCallbackContent() {
  const router = useRouter()
  const params = useSearchParams()

  useEffect(() => {
    const run = async () => {
      const token = params.get('token')
      const user = params.get('user')

      if (!token || !user) {
        router.push('/login')
        return
      }

      setAuth(token, JSON.parse(decodeURIComponent(user)))

      // --- Vérifie si un event était en attente de création ---
      const pendingEventRaw = sessionStorage.getItem('pendingEvent')

      if (pendingEventRaw) {
        sessionStorage.removeItem('pendingEvent')
        try {
          const { title, eventType } = JSON.parse(pendingEventRaw)

          const eventRes = await fetch(`${API_URL}/api/events`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ title, eventType })
          })

          const eventData = await eventRes.json()

          if (eventRes.ok) {
            router.push(`/events/${eventData.id}/gifts`)
            return
          }
        } catch (err) {
          // en cas d'échec, on retombe sur le comportement normal ci-dessous
        }
      }
      // --- fin ---

      const redirectTo = localStorage.getItem('redirectAfterLogin') || '/dashboard'
      localStorage.removeItem('redirectAfterLogin')
      router.push(redirectTo)
    }

    run()
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC]">
      <div className="flex flex-col items-center gap-3">
        <svg className="animate-spin h-6 w-6 text-[#2563FF]" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
        <p className="text-sm text-[#98A2B3]">Signing you in...</p>
      </div>
    </div>
  )
}

export default function AuthCallback() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC]">
          <div className="flex flex-col items-center gap-3">
            <svg className="animate-spin h-6 w-6 text-[#2563FF]" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            <p className="text-sm text-[#98A2B3]">Signing you in...</p>
          </div>
        </div>
      }
    >
      <AuthCallbackContent />
    </Suspense>
  )
}