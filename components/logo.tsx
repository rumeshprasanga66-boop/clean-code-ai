import Link from 'next/link'
import { Code2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2 font-semibold', className)}
      aria-label="CleanCode AI home"
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Code2 className="size-5" aria-hidden="true" />
      </span>
      <span className="text-lg tracking-tight text-foreground">
        CleanCode<span className="text-primary">.ai</span>
      </span>
    </Link>
  )
}
