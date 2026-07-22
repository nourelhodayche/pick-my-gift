'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'
import { setAuth } from '@/lib/auth'

// Toute la logique de register-page.jsx, réutilisable en page complète OU en sheet/modal.
// Flow : form -> envoi OTP (compte pas encore créé) -> vérif OTP (compte créé + auth)
//
// IMPORTANT : le backend (sendOtp) exige name, email, phone, password, dateOfBirth.
// Les erreurs renvoyées par l'API sont sous la forme { error: '...' }, pas { message: '...' }.
export function useRegisterForm({ onSuccess } = {}) {
  const router = useRouter()
  const [step, setStep] = useState('form') // 'form' | 'otp'
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
  })
  const [otp, setOtp] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  useEffect(() => {
    if (resendCooldown <= 0) return
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [resendCooldown])

  const calculateAge = (dobStr) => {
    const birthDate = new Date(dobStr)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const m = today.getMonth() - birthDate.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--
    return age
  }

  const validateForm = () => {
    if (!form.name.trim()) return 'Name is required'
    if (!form.email.includes('@')) return 'Please enter a valid email'
    if (form.phone.trim().length < 9) return 'Please enter a valid phone number'
    if (form.password.length < 8) return 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) return 'Passwords do not match'
    if (!form.dateOfBirth) return 'Please select your date of birth'
    if (calculateAge(form.dateOfBirth) < 13) return 'You must be at least 13 years old'
    if (!agreed) return 'Please agree to the Terms of Service'
    return ''
  }

  // Étape 1 : valide le formulaire et envoie le code OTP (le compte n'existe pas encore)
  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    setLoading(true)
    try {
      await api.post('/api/auth/otp/send', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        dateOfBirth: form.dateOfBirth,
      })
      setStep('otp')
      setResendCooldown(30)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not send verification code')
    } finally {
      setLoading(false)
    }
  }

  // Renvoyer le code (même endpoint que l'envoi initial)
  const handleResendOtp = async () => {
    if (resendCooldown > 0) return
    setError('')
    setLoading(true)
    try {
      await api.post('/api/auth/otp/send', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        dateOfBirth: form.dateOfBirth,
      })
      setResendCooldown(30)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not resend code')
    } finally {
      setLoading(false)
    }
  }

  // Étape 2 : vérifie le code -> le backend crée le compte -> authentifie
  const handleVerifyOtp = async (e) => {
    e?.preventDefault?.()
    if (otp.length !== 6) {
      setError('Enter the 6-digit code')
      return
    }
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/api/auth/otp/verify', {
        email: form.email,
        code: otp,
      })
      setAuth(res.data.token, res.data.user)

      const pendingToken = localStorage.getItem('pendingInvitationToken')
      if (pendingToken) {
        try {
          await api.post(`/api/invitations/${pendingToken}/join`)
        } catch (e) {
          // ignore already joined
        }
        localStorage.removeItem('pendingInvitationToken')
      }

      const redirectTo =
        localStorage.getItem('redirectAfterLogin') ||
        new URLSearchParams(window.location.search).get('redirect') ||
        '/dashboard'
      localStorage.removeItem('redirectAfterLogin')

      if (onSuccess) {
        onSuccess(redirectTo)
      } else {
        router.replace(redirectTo)
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid or expired code')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleRegister = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`
  }

  const maxDob = new Date(Date.now() - 13 * 365.25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  return {
    step,
    form,
    otp,
    setOtp,
    showPassword,
    setShowPassword,
    agreed,
    setAgreed,
    error,
    loading,
    resendCooldown,
    maxDob,
    handleChange,
    handleSubmit,
    handleVerifyOtp,
    handleResendOtp,
    handleGoogleRegister,
  }
}