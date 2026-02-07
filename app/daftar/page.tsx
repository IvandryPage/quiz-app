'use client'
import { AuthForm } from "@/components/layout/AuthForm";
import { getUserList } from "@/lib/utils";
import { AuthData } from "@/types/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Daftar() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  
  const handleSubmit = (data: AuthData) => {
    const users = getUserList()
    
    const exists = users.some(u => u.username === data.username)
    if (exists) {
      setError('User telah terdaftar')
      return
    }

    users.push({
      username: data.username,
      password: data.password,
    })

    localStorage.setItem("user_list", JSON.stringify(users))

    router.push('/login')
  }


  return (
    <main className="flex items-center justify-center min-h-screen">  
      <AuthForm 
        type="daftar" 
        onSubmit={handleSubmit}
        error={error}
      />
    </main>
  )
}
