'use client'
import { getActiveUser } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    if (!getActiveUser()) {
      router.replace('/login')
    }
  })
  
  return (
    <main className="grid grid-cols-12">

    </main>
  )
}