export function Timer({ seconds }: { seconds: number }) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <span className="text-sm font-bold border-b-2 border-foreground">
      {mm}:{ss}
    </span>
  )
}
