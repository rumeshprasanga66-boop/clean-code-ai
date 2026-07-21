'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Loader2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OAuthButtons } from '@/components/oauth-buttons'
import { AuthDivider, AuthField } from '@/components/auth-card'
import { registerSignup } from '@/app/actions/signup'

export function SignupForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (loading || !agreed) return
    setError(null)
    setLoading(true)
    const result = await registerSignup({ name, email })
    setLoading(false)
    if (result.success) {
      setDone(true)
    } else {
      setError(result.error ?? 'Something went wrong. Please try again.')
    }
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-primary/30 bg-accent px-4 py-8 text-center">
        <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Check className="size-5" />
        </span>
        <p className="text-base font-semibold text-foreground">
          Account created!
        </p>
        <p className="text-sm text-muted-foreground">
          Welcome aboard, {name.split(' ')[0] || 'there'}. Check your inbox to
          get started.
        </p>
      </div>
    )
  }

  return (
    <div>
      <OAuthButtons verb="Sign up" />

      <AuthDivider label="Or sign up with email" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthField
          id="name"
          label="Full Name"
          type="text"
          autoComplete="name"
          placeholder="Ada Lovelace"
          value={name}
          onChange={setName}
        />
        <AuthField
          id="work-email"
          label="Work Email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={setEmail}
        />
        <AuthField
          id="new-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a strong password"
          value={password}
          onChange={setPassword}
        />

        <label className="flex items-start gap-2.5 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-border text-primary accent-[var(--primary)] focus:ring-2 focus:ring-primary/20"
          />
          <span className="leading-relaxed">
            I agree to the{' '}
            <Link href="#" className="font-medium text-primary hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="font-medium text-primary hover:underline">
              Privacy Policy
            </Link>
          </span>
        </label>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button
          type="submit"
          size="lg"
          disabled={loading || !agreed}
          className="mt-1 h-11"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Creating account
            </>
          ) : (
            'Create Free Account'
          )}
        </Button>
      </form>
    </div>
  )
}
