import { useEffect, useMemo, useState } from 'react'
import { fetchQuestions } from '@/lib/api'
import { Question } from '@/types/quiz'
import { shuffle } from '@/lib/utils'

const STORAGE_KEY = 'quiz:state'
const QUESTIONS_KEY = 'quiz:questions'

export function useQuiz(categoryId: number | null, durationMs = 1 * 60 * 1000) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (!categoryId) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return

      const parsed = JSON.parse(raw)
      if (parsed.categoryId !== categoryId) return

      setAnswers(parsed.answers ?? {})
      setCurrentQuestion(parsed.currentQuestion ?? 0)
      setStartedAt(parsed.startedAt ?? Date.now())
      setFinished(parsed.finished ?? false)
    } catch {
      setStartedAt(Date.now())
    }
  }, [categoryId])

  useEffect(() => {
    if (!categoryId) return

    const raw = localStorage.getItem(QUESTIONS_KEY)
    if (raw) {
      try {
        const stored: { categoryId: number; results: Question[] } = JSON.parse(raw)
        if (stored.categoryId === categoryId && stored.results?.length > 0) {
          setQuestions(stored.results)
          setLoading(false)
          return
        }
      } catch {
        localStorage.removeItem(QUESTIONS_KEY)
      }
    }

    fetchQuestions(categoryId)
      .then((data) => {
        if (!data) return
        localStorage.setItem(
          QUESTIONS_KEY,
          JSON.stringify({ categoryId, results: data })
        )
        setQuestions(data)
      })
      .catch(() => setQuestions([]))
      .finally(() => setLoading(false))
  }, [categoryId])

  useEffect(() => {
    if (!categoryId || !startedAt) return
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        categoryId,
        answers,
        currentQuestion,
        startedAt,
        finished,
        durationMs,
      })
    )
  }, [categoryId, answers, currentQuestion, finished, startedAt, durationMs])

  useEffect(() => {
    if (!startedAt && questions.length > 0) {
      setStartedAt(Date.now())
    }
  }, [questions, startedAt])

  const options = useMemo(() => {
    const q = questions[currentQuestion]
    if (!q) return []
    return shuffle([...q.incorrect_answers, q.correct_answer])
  }, [questions, currentQuestion])

  const selectAnswer = (value: string) => {
    if (finished) return
    setAnswers(prev => ({ ...prev, [currentQuestion]: value }))
    setCurrentQuestion(prev => (prev < questions.length - 1 ? prev + 1 : prev))
  }

  const finishQuiz = () => setFinished(true)

  const result = useMemo(() => {
    const correct = questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correct_answer ? 1 : 0),
      0
    )
    const answered = Object.keys(answers).length
    return {
      correct,
      wrong: answered - correct,
      answered,
      total: questions.length,
    }
  }, [answers, questions])

  return {
    loading,
    questions,
    currentQuestion,
    answers,
    options,
    startedAt,
    finished,
    result,
    selectAnswer,
    setCurrentQuestion,
    finishQuiz,
    durationMs,
  }
}
