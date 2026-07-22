'use client'

import { useRouter } from 'next/navigation'
import AuthSheet from '@/components/auth/AuthSheet'

export default function InterceptedRegister() {
  const router = useRouter()
  return <AuthSheet mode="register" onClose={() => router.back()} />
}