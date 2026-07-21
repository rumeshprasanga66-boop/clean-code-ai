'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { FadeIn } from '@/components/motion'

const faqs = [
  {
    q: 'Do I really own the exported code?',
    a: 'Yes. CleanCode generates standard Next.js, TypeScript, and Tailwind CSS with no proprietary runtime or lock-in. Export a ZIP or push to your own GitHub repository at any time.',
  },
  {
    q: 'Can my developers edit the code directly?',
    a: 'Absolutely. Our bi-directional Git sync means engineers can work in VS Code while the visual editor stays in sync. Edit in either place without breaking the other.',
  },
  {
    q: 'Which backends are supported?',
    a: 'We ship pre-configured visual blocks for Supabase (PostgreSQL) and Clerk authentication, with GitHub, Google, and Apple OAuth ready out of the box.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes. The Free tier gives you the full browser-based visual builder and unlimited previews. Upgrade to Pro when you want unlimited exports and live database sync.',
  },
  {
    q: 'Can I use CleanCode for client projects?',
    a: 'The Agency tier is built for exactly that — 3 team seats, white-label exports, and a visual CMS client mode so your clients can safely manage content.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-base font-medium text-foreground">{q}</span>
        <span className="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
          {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
        </span>
      </button>
      {open && (
        <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
          {a}
        </p>
      )}
    </div>
  )
}

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <FadeIn className="text-center">
          <span className="text-sm font-semibold text-primary">FAQ</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions
          </h2>
        </FadeIn>

        <FadeIn className="mt-10" delay={0.1}>
          <div>
            {faqs.map((faq) => (
              <FaqItem key={faq.q} {...faq} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
