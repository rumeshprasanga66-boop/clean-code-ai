import { MousePointer2, Sparkles, GitPullRequest } from 'lucide-react'
import { FadeIn } from '@/components/motion'

const steps = [
  {
    icon: MousePointer2,
    step: '01',
    title: 'Design visually',
    description:
      'Drag and drop components onto the canvas. Arrange layouts, tweak spacing, and build responsive UIs without touching a line of code.',
  },
  {
    icon: Sparkles,
    step: '02',
    title: 'Prompt the AI',
    description:
      'Describe what you need in plain English. CleanCode wires up auth, databases, and logic into idiomatic Next.js Server Components.',
  },
  {
    icon: GitPullRequest,
    step: '03',
    title: 'Export & own it',
    description:
      'Push straight to GitHub or download the ZIP. You get human-readable React, TypeScript, and Tailwind — 100% yours.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-primary">
            How It Works
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From idea to repository in three steps
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <FadeIn key={step.step} delay={i * 0.1}>
              <div className="relative h-full">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-card text-primary shadow-sm">
                    <step.icon className="size-5" />
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
