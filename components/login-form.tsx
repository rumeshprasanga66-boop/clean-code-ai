'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OAuthButtons } from '@/components/oauth-buttons'
import { AuthDivider, AuthField } from '@/components/auth-card'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    // Simulated sign-in action
    setTimeout(() => setLoading(false), 1200)
  }

  return (
    <div>
      <OAuthButtons verb="Continue" />

      <AuthDivider label="Or continue with email" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthField
          id="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={setEmail}
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={setPassword}
          action={
            <Link
              href="#"
              className="text-xs font-medium text-primary hover:underline"
            >
              Forgot password?
            </Link>
          }
        />

        <Button type="submit" size="lg" disabled={loading} className="mt-1 h-11">
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Signing in
            </>
          ) : (
            'Sign In with Email'
          )}
        </Button>
      </form>
    </div>
  )
}
