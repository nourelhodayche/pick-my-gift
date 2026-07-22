'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import { setAuth } from '@/lib/auth'

// Toute la logique de login-page.jsx, réutilisable en page complète OU en sheet/modal.
export function useLoginForm({ onSuccess } = {}) {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  useEffect(() => {
    const redirect = new URLSearchParams(window.location.search).get('redirect')
    if (redirect) localStorage.setItem('redirectAfterLogin', redirect)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/api/auth/login', form)
      setAuth(res.data.token, res.data.user)

      const pendingToken = localStorage.getItem('pendingInvitationToken')
      if (pendingToken) {
        try { await api.post(`/api/invitations/${pendingToken}/join`) } catch {}
        localStorage.removeItem('pendingInvitationToken')
      }

      const redirectTo =
        localStorage.getItem('redirectAfterLogin') ||
        new URLSearchParams(window.location.search).get('redirect') ||
        '/dashboard'
      localStorage.removeItem('redirectAfterLogin')

      // En mode sheet/modal, onSuccess ferme le modal au lieu de naviguer vers une page.
      if (onSuccess) {
        onSuccess(redirectTo)
      } else {
        router.push(redirectTo)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    localStorage.setItem(
      'redirectAfterLogin',
      new URLSearchParams(window.location.search).get('redirect') || '/dashboard'
    )
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`
  }

  return {
    form,
    showPassword,
    setShowPassword,
    error,
    loading,
    handleChange,
    handleSubmit,
    handleGoogleLogin,
  }
}