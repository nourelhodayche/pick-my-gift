'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/api'

// Flow : email -> envoi code -> code + nouveau mot de passe -> succès
export function useForgotPassword({ onDone } = {}) {
  const [step, setStep] = useState('email') // 'email' | 'reset' | 'success'
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)

  useEffect(() => {
    if (resendCooldown <= 0) return
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [resendCooldown])

  // Étape 1 : envoie le code à l'email
  const handleSendCode = async (e) => {
    e?.preventDefault?.()
    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }
    setError('')
    setLoading(true)
    try {
      await api.post('/api/auth/forgot-password/send', { email })
      setStep('reset')
      setResendCooldown(30)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not send code')
    } finally {
      setLoading(false)
    }
  }

  const handleResendCode = async () => {
    if (resendCooldown > 0) return
    setError('')
    setLoading(true)
    try {
      await api.post('/api/auth/forgot-password/send', { email })
      setResendCooldown(30)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not resend code')
    } finally {
      setLoading(false)
    }
  }

  // Étape 2 : vérifie le code + change le mot de passe
  const handleResetPassword = async (e) => {
    e?.preventDefault?.()
    if (code.length !== 6) {
      setError('Enter the 6-digit code')
      return
    }
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    setError('')
    setLoading(true)
    try {
      await api.post('/api/auth/forgot-password/reset', {
        email,
        code,
        newPassword
      })
      setStep('success')
      setTimeout(() => {
        onDone?.()
      }, 1500)
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid or expired code')
    } finally {
      setLoading(false)
    }
  }

  return {
    step,
    email,
    setEmail,
    code,
    setCode,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    loading,
    resendCooldown,
    handleSendCode,
    handleResendCode,
    handleResetPassword,
  }
}