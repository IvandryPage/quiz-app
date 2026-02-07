export type Category = {
  id: string
  name: string
}

export type CategoryDTO = {
  trivia_categories: Category[]
}

export type Question = {
  type: string,
  difficulty: string,
  category: string,
  question: string,
  correct_answer: string,
  incorrect_answer: string[]
}

export type QuestionDTO = {
  response_code: number
  results: Question[]
}