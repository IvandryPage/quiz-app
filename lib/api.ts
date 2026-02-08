import { Category, CategoryDTO, Question, QuestionDTO } from '@/types/quiz';
import axios from 'axios';

const api = axios.create({
  baseURL: "https://opentdb.com",
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchCategories(): Promise<Category[]> {
  const res = await api.get<CategoryDTO>("api_category.php")
  return res.data.trivia_categories
}

export async function fetchQuestions(categoryId: number): Promise<Question[] | null> {
  if (!categoryId) return null
  const res = await api.get<QuestionDTO>(`/api.php?amount=10&category=${categoryId}&type=multiple`)
  return res.data.results
}