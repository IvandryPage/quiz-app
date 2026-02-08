'use client'

import { useSearchParams } from 'next/navigation'
import { decodeHtml } from '@/lib/utils'
import { useQuiz } from '@/hooks/useQuiz'
import { useTimer } from '@/hooks/useTimer'
import { Timer } from '@/components/layout/Timer'
import { Button } from '@/components/ui/button'
import { useRouter } from "next/navigation"
import { useEffect } from 'react'
import { isAuthenticated } from '@/lib/auth'

export function QuizClient() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  const categoryId = categoryParam ? Number(categoryParam) : null
  const router = useRouter()

   useEffect(() => {
    if (!isAuthenticated()) {
      router.replace('/login')
    }
  })

  const {
    questions,
    answers,
    currentQuestion,
    loading,
    options,
    selectAnswer,
    setCurrentQuestion,
    startedAt,
    finished,
    finishQuiz,
    result,
    durationMs,
  } = useQuiz(categoryId)

  const { remainingSeconds } = useTimer(durationMs, startedAt, finishQuiz)

  if (!categoryId)
    return <div className="flex h-screen items-center justify-center font-mono text-sm">Kategori tidak ditemukan</div>
  if (loading || !questions) {
    return (
      <div className="flex h-screen items-center justify-center font-mono">
        <div className="space-y-4 w-full max-w-4xl px-6">
          <div className="h-8 w-32 bg-foreground/10 animate-pulse mb-8" />
          <div className="h-40 w-full bg-foreground/5 border border-foreground/10 animate-pulse" />
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-12 bg-foreground/5 border border-foreground/5 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (finished)
    return (
      <div className="h-screen flex items-center justify-center font-mono">
        <div className="border p-8 bold-shadow space-y-3 max-w-sm w-full">
          <h2 className='text-center font-bold text-2xl font-heading'>HASIL</h2>
          <p>Benar: {result.correct}</p>
          <p>Salah: {result.wrong}</p>
          <p>Dijawab: {result.answered}</p>
          <p>Total: {result.total}</p>
          <Button 
            onClick={() => {
              router.replace('/')
              localStorage.removeItem('quiz:state')
              localStorage.removeItem('quiz:questions')
            }} 
            className='flex w-full items-center justify-between p-4 border text-left transition-all duration-200'>
            Kembali
          </Button>
        </div>
      </div>
    )

  return (
    <div className='min-h-screen bg-background text-foreground flex items-center justify-center p-6 font-mono'>
      <div className='max-w-4xl w-full flex flex-col gap-8'>

        {/* Header */}
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-end">
            <h1 className="text-4xl font-black tracking-tighter italic uppercase">
              <Timer seconds={remainingSeconds} />
            </h1>
            <span className="text-sm font-bold border-b-2 border-foreground">
              {String(currentQuestion + 1).padStart(2, '0')} / {questions.length}
            </span>
          </div>

          <div className='flex justify-between items-center'>
            <div className='flex flex-wrap gap-2'>
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`h-8 w-8 text-xs transition-all duration-200 border flex items-center justify-center
                    ${currentQuestion === index
                      ? 'bg-foreground text-background border-foreground scale-110 z-10'
                      : answers[index]
                        ? 'bg-muted/50 border-foreground/20 text-foreground/50'
                        : 'bg-background border-foreground/20 hover:border-foreground'
                    }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <Button 
              onClick={() => {
                finishQuiz()
              }} 
              className='flex items-center justify-between p-4 border text-left transition-all duration-200'>
              Finish
            </Button>
          </div>
        </div>

        {/* Quiz Area */}
        <main className='grid grid-cols-1 md:grid-cols-2 gap-12 items-start'>
          {/* Question */}
          <div className="space-y-6">
            <div className="p-8 border-l-4 bold-shadow">
              <h2 className="text-2xl font-medium leading-tight">
                {decodeHtml(questions[currentQuestion].question)}
              </h2>
            </div>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {options.map((option, index) => {
              const isSelected = answers[currentQuestion] === option
              return (
                <button
                  key={index}
                  onClick={() => selectAnswer(option)}
                  className={`
                    group relative flex items-center justify-between p-4 border text-left transition-all duration-200
                    ${isSelected
                      ? 'bg-foreground text-background border-foreground translate-x-1 light-dark-shadow'
                      : 'bg-background text-foreground border-foreground/10 hover:border-foreground/40 hover:bg-foreground/5 light-shadow'
                    }
                  `}
                >
                  <span className="text-sm uppercase tracking-wide pr-4">
                    {decodeHtml(option)}
                  </span>
                </button>
              )
            })}
          </div>
        </main>
      </div>
    </div>
  )
}
