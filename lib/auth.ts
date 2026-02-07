import { AuthData, AuthResponse } from "@/types/auth";
import { getActiveUser, getUserList } from "./utils";

export function logout() {
  sessionStorage.removeItem('auth:current_user')
}

export function login(data: AuthData): AuthResponse {
  const users = getUserList()
  const user = users.find(u => u.username === data.username && u.password === data.password)
  if (!user) {
    return  {ok: false, error: "Username atau password salah"}
  }
  sessionStorage.setItem('auth:current_user', JSON.stringify(data.username))
  return {ok: true}
}

export function daftar(data: AuthData): AuthResponse {
  const users = getUserList()
  const exists = users.some(u => u.username === data.username)
  
  if (exists) {
    return {ok: false, error: 'User telah terdaftar'}
  }

  users.push({
    username: data.username,
    password: data.password,
  })

  localStorage.setItem("user_list", JSON.stringify(users))
  return {ok: true}
}

export function isAuthenticated(): boolean {
  if (getActiveUser()) return true
  return false
}