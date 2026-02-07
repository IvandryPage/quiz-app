'use client'
import { AuthForm } from "@/components/layout/AuthForm"
import { getActiveUser, getUserList } from "@/lib/utils"
import { AuthData } from "@/types/auth"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Login() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  
  useEffect(() => {
    if (getActiveUser()) {
      router.replace('/')
    }
  })

  const handleSubmit = (data: AuthData) => {
    const users = getUserList()

    const user = users.find(u => u.username === data.username && u.password === data.password)
    if (!user) {
      setError('Username atau Password salah!')
      return
    }
    
    sessionStorage.setItem('auth:current_user', JSON.stringify(data.username))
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
