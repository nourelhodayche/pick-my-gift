'use client'

import { useRouter } from 'next/navigation'
import AuthSheet from '@/components/auth/AuthSheet'

export default function InterceptedLogin() {
  const router = useRouter()
  return <AuthSheet mode="login" onClose={() => router.back()} />
}