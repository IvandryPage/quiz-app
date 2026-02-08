'use client'

import { Suspense } from 'react'
import { QuizClient } from '@/components/layout/QuizClient'

export default function QuizPage() {
  return (
   <Suspense fallback={
    <div className="flex h-screen items-center justify-center font-mono text-sm">Loading ...</div>
   }>
      <QuizClient />
   </Suspense>
  )
}
