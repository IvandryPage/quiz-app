'use client'
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card"
import { isAuthenticated } from "@/lib/auth"
import CategoryPicker from "@/components/layout/CategoryPicker"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import dynamic from "next/dynamic"

const SiteNavbar = dynamic(() => import("@/components/layout/SiteNavbar"), { ssr: false })

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace('/login')
    }
  })
  
  return (
    <>
      <SiteNavbar />
      <main>
        <Card className="w-full max-w-3xl mx-auto rounded-none bold-shadow">
          <CardHeader>
            <CardTitle>Pilih Kategori</CardTitle>
          </CardHeader>
          <CardContent>
            <CategoryPicker />
          </CardContent>
        </Card>
      </main>
    </>
  )
}