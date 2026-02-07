export type User = {
  username: string
  password: string
}

export type AuthData = {
  username: string
  password: string
  confirmPassword?: string
}

export type AuthType = 'login' | 'daftar'
export type AuthResponse = {ok: true} | {ok: false, error: string}