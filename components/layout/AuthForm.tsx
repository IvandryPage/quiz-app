'use client'

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { SubmitEvent, useState } from "react"

import { useAuthForm } from "@/hooks/useAuthForm"
import { getContent, getData } from "@/lib/utils"
import { AuthData, AuthType } from "@/types/auth"

interface AuthFormProps {
  type: AuthType
  onSubmit: (authData: AuthData) => void
  error?: string | null
}

export function AuthForm({ type, onSubmit, error }: AuthFormProps) {
  const {
    username,
    password,
    confirmPassword,
    handleChange,
    isPasswordMismatch,
  } = useAuthForm()

  const [confirmTouched, setConfirmTouched] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const content = getContent(type)
  const showPasswordError =
    type === "daftar" && confirmTouched && isPasswordMismatch()

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    onSubmit(getData(formData, type))
  }

  return (
    <Card className="w-full max-w-md mx-auto rounded-none bold-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="text-center text-3xl sm:text-4xl font-heading">
          {content.title}
        </CardTitle>
        {error && (
          <div
            role="alert"
            className="text-sm text-red-500 text-center"
          >
            {error}
          </div>
        )}
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Username */}
          <div className="grid gap-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              name="username"
              type="text"
              placeholder="Username"
              value={username}
              onChange={handleChange}
              autoFocus
              required
            />
          </div>

          {/* Password */}
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword(!showPassword)}
                className="text-sm text-muted-foreground hover:underline"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              placeholder="Minimal 8 karakter"
              minLength={8}
              onChange={handleChange}
              required
            />
          </div>

          {/* Confirm Password */}
          {type === "daftar" && (
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                placeholder="Ulangi password"
                minLength={8}
                onChange={handleChange}
                onFocus={() => setConfirmTouched(true)}
                aria-invalid={showPasswordError}
                className={showPasswordError ? "border-red-500 focus-visible:ring-red-500" : ""}
                required
              />

              {showPasswordError && (
                <p role="alert" className="text-sm text-red-500">
                  Password tidak sama
                </p>
              )}
            </div>
          )}

          {/* Submit */}
          <Button
            type="submit"
            className="w-full mt-2 h-11"
            disabled={
              !password || !username ||
              (type === "daftar" && isPasswordMismatch()) 
            }
          >
            {content.action}
          </Button>

          {/* CTA */}
          <div className="text-right text-sm">
            <Link
              href={content.ctaLink}
              className="hover:underline text-muted-foreground"
            >
              {content.cta}
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
