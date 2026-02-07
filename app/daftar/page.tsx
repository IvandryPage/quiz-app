'use client'
import { AuthForm } from "@/components/layout/AuthForm";
import { daftar } from "@/lib/auth";
import { AuthData } from "@/types/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Daftar() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  
  const handleSubmit = (data: AuthData) => {
    const response = daftar(data)
    if (!response.ok) {
      setError('User telah terdaftar')
      return
    }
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
