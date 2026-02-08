import { useEffect, useRef, useState } from 'react'

export function useTimer(durationMs: number, startedAt: number | null, onExpire: () => void) {
  
  const [remaining, setRemaining] = useState(durationMs)
  const rafRef = useRef<number | null>(null)
  
  const onExpireRef = useRef(onExpire)
  
  useEffect(() => {
    onExpireRef.current = onExpire
  }, [onExpire])

  useEffect(() => {
    if (startedAt === null) {
      const x = () => setRemaining(durationMs)
      x()
      return
    }

    const tick = () => {
      const elapsed = Date.now() - startedAt
      const newRemaining = Math.max(durationMs - elapsed, 0)
      
      setRemaining(newRemaining)

      if (newRemaining > 0) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        onExpireRef.current()
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [durationMs, startedAt]) 

  return {
    remainingMs: remaining,
    remainingSeconds: Math.ceil(remaining / 1000),
  }
}