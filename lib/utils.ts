import { AuthData, AuthType, User } from "@/types/auth"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/* Auth Utilities */
export function getUserList(): User[] {
  const raw = localStorage.getItem('user_list')
  const users: User[] = raw ? JSON.parse(raw) : [];
  return users
}

export function getActiveUser() {
  if (typeof window === "undefined") return null

  const raw = sessionStorage.getItem('auth:current_user')
  return raw ? JSON.parse(raw) : null;
}

/* Form Utilities */
export function getContent(type: string) {
  const content = type === 'login' ? {
      title: 'Login',
      cta: 'Belum memiliki akun?',
      ctaLink: '/daftar',
      action: 'Masuk'
    } : {
      title: 'Daftar',
      cta: 'Sudah memiliki akun?',
      ctaLink: '/login',
      action: 'Daftar'
    }

  return content
}

export function getData(formData: FormData, type: AuthType): AuthData {
  const data: AuthData = {
    username: formData.get('username') as string,
    password: formData.get('password') as string,
  }

  if (type == 'daftar') {
    data.confirmPassword = formData.get('confirmPassword') as string
  }
  return data
}

/* Quiz Utilities */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function decodeHtml(html: string): string {
  const txt = document.createElement("textarea")
  txt.innerHTML = html
  return txt.value
}
