'use client'
import { AuthForm } from "@/components/layout/AuthForm"
import { isAuthenticated, login } from "@/lib/auth"
import { AuthData } from "@/types/auth"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Login() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  
  useEffect(() => {
    if (isAuthenticated()) {
      router.replace('/')
    }
  })

  const handleSubmit = (data: AuthData) => {
    const response = login(data)
    if (!response.ok) {
      setError('Username atau Password salah!')
      return
    }
    router.replace("/")
  }

  return (
    <main className="flex items-center justify-center min-h-screen">  
      <AuthForm 
        type="login"
        onSubmit={handleSubmit}
        error={error}       
      />
    </main>
  )
}
