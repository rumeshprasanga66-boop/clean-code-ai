'use client'

import { useState } from 'react'
import { Sparkles, ArrowRight, Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductMockup } from '@/components/product-mockup'
import { motion } from '@/components/motion'
import { joinWaitlist } from '@/app/actions/signup'

export function Hero() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || status === 'loading') return
    setError(null)
    setStatus('loading')
    const result = await joinWaitlist(email)
    if (result.success) {
      setStatus('success')
    } else {
      setStatus('idle')
      setError(result.error ?? 'Something went wrong. Please try again.')
    }
  }

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <Sparkles className="size-3.5 text-primary" />
            Announcing CleanCode Engine v2.0 — Zero Vendor Lock-In
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            Build Visually with AI. Export Clean Next.js Code.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            The drag-and-drop web app builder that compiles directly into
            human-readable React, TypeScript, and Tailwind CSS. Click export to
            own 100% of your GitHub repository.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-8 w-full max-w-md"
          >
            {status === 'success' ? (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-accent px-4 py-3 text-sm font-medium text-primary">
                <Check className="size-4" />
                You&apos;re on the list! We&apos;ll be in touch soon.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="waitlist-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-11 flex-1 rounded-xl border border-border bg-card px-4 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === 'loading'}
                  className="h-11 px-5"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Joining
                    </>
                  ) : (
                    <>
                      Join Beta Waitlist
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
            {error && (
              <p className="mt-3 text-sm text-destructive">{error}</p>
            )}
            <p className="mt-4 text-sm text-muted-foreground">
              Joined by{' '}
              <span className="font-semibold text-foreground">1,400+</span>{' '}
              Next.js developers and agency leads.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mx-auto mt-14 max-w-5xl"
        >
          <ProductMockup />
        </motion.div>
      </div>
    </section>
  )
}
