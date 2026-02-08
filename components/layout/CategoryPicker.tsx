import { Label } from "../ui/label"
import { Button } from "../ui/button"
import { useCategoryPicker } from "@/hooks/useCategoryPicker"
import { useState } from "react";
import { SubmitEvent } from "react";
import { useRouter } from "next/navigation";

export default function CategoryPicker() {
  const {loading, categories} = useCategoryPicker()
  const [selectedCategory, setSelectedCategory] = useState('');
  const router = useRouter()
  
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    router.push(`/quiz?category=${selectedCategory}`)
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-wrap gap-5">
        {loading ? (
            <div>Loading...</div>
          ) : (categories.map((c) => (
            <Label
              key={c.id}
              htmlFor={c.id}
              className="
                flex items-center justify-between
                border rounded-md p-4 cursor-pointer
                transition
                hover:bg-muted
                has-checked:border-foreground
                has-checked:bg-foreground/30
              "
            >
              <span className="text-sm font-medium">{c.name}</span>

              <input
                type="radio"
                name="category"
                id={c.id}
                value={c.id}
                checked={selectedCategory === c.id}
                onChange={() => setSelectedCategory(c.id)}
                className="sr-only"
              />
            </Label>
          )))}
        <Button
          className="w-full mt-4 py-2 text-sm rounded-md"
          disabled={!selectedCategory}
        >
          Mulai
        </Button>
      </div>
    </form>
  )
}