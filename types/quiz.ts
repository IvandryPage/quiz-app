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
  incorrect_answers: string[]
}

export type QuestionDTO = {
  response_code: number
  results: Question[]
}

export type StoredQuiz = {
  categoryId: number
  startedAt: number
  durationMs: number
  answers: Record<number, string>
  currentQuestion: number
  finished: boolean
}


export type QuizResult = {
  correct: number;
  incorrect: number;
  answered: number;
  total: number;
}