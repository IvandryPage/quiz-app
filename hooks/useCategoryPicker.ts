import { fetchCategories } from "@/lib/api"
import { Category } from "@/types/quiz"
import { useEffect, useState } from "react"

export function useCategoryPicker() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
      .then(data => setCategories(data))
      .catch(() => setCategories([]))
      .finally(() => setLoading(false))
  }, [])

  return {
    categories,
    loading
  }
}