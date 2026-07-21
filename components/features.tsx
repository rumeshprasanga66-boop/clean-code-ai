import { Package, GitBranch, Database } from 'lucide-react'
import { FadeIn } from '@/components/motion'

const features = [
  {
    icon: Package,
    title: 'Zero Vendor Lock-in',
    description:
      'Export a clean ZIP or push to GitHub in one click. Your code is yours — no proprietary runtime, no hidden dependencies.',
  },
  {
    icon: GitBranch,
    title: 'Bi-Directional Git Sync',
    description:
      'Developers can edit code in VS Code without ever breaking the visual editor. Changes flow both ways, seamlessly.',
  },
  {
    icon: Database,
    title: 'Native Supabase & Clerk Wiring',
    description:
      'Pre-configured visual blocks for PostgreSQL and Auth. Wire up your backend without writing boilerplate.',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 bg-secondary/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-primary">Features</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to ship production apps
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            A visual builder built for engineers who refuse to compromise on
            code quality.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 0.1}>
              <div className="group h-full rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                  <feature.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
