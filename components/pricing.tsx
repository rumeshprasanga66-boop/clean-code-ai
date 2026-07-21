import Link from 'next/link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FadeIn } from '@/components/motion'
import { cn } from '@/lib/utils'

const tiers = [
  {
    name: 'Free',
    price: '$0',
    cadence: '/mo',
    description: 'For exploring and prototyping in the browser.',
    features: [
      'Browser visual builder',
      'Unlimited previews',
      'Community support',
      'Basic component library',
    ],
    cta: 'Start for free',
    highlighted: false,
  },
  {
    name: 'Pro Founder',
    price: '$29',
    cadence: '/mo',
    description: 'For solo builders shipping real products.',
    features: [
      'Unlimited GitHub exports',
      'Live Supabase DB sync',
      'Custom domains',
      'Priority AI generation',
      'Email support',
    ],
    cta: 'Start Pro trial',
    highlighted: true,
  },
  {
    name: 'Agency',
    price: '$99',
    cadence: '/mo',
    description: 'For teams delivering client work at scale.',
    features: [
      '3 team seats',
      'White-label exports',
      'Visual CMS client mode',
      'Shared component registry',
      'Dedicated support',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16 bg-secondary/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-primary">Pricing</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Start free. Upgrade when you&apos;re ready to export and ship.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <FadeIn key={tier.name} delay={i * 0.1} className="h-full">
              <div
                className={cn(
                  'flex h-full flex-col rounded-xl border bg-card p-6 shadow-sm transition-all',
                  tier.highlighted
                    ? 'border-primary shadow-md ring-1 ring-primary/20'
                    : 'border-border',
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-foreground">
                    {tier.name}
                  </h3>
                  {tier.highlighted && (
                    <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight text-foreground">
                    {tier.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {tier.cadence}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  variant={tier.highlighted ? 'default' : 'outline'}
                  className="mt-8 w-full"
                  render={<Link href="/signup">{tier.cta}</Link>}
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
