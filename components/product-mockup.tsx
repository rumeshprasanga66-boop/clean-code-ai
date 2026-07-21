import { Sparkles, MousePointer2, LayoutGrid, Type, Square } from 'lucide-react'

function CodeLine({
  indent = 0,
  children,
}: {
  indent?: number
  children: React.ReactNode
}) {
  return (
    <div
      className="whitespace-pre leading-6"
      style={{ paddingLeft: `${indent * 0.75}rem` }}
    >
      {children}
    </div>
  )
}

export function ProductMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg shadow-slate-900/5">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-3">
        <span className="size-3 rounded-full bg-border" />
        <span className="size-3 rounded-full bg-border" />
        <span className="size-3 rounded-full bg-border" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">
          cleancode.ai / editor
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Visual canvas */}
        <div className="flex flex-col border-b border-border lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <MousePointer2 className="size-3.5 text-primary" />
              Visual Canvas
            </div>
          </div>

          <div className="flex-1 space-y-3 bg-secondary/50 p-4">
            <div className="flex flex-wrap gap-2">
              {[
                { icon: LayoutGrid, label: 'Section' },
                { icon: Type, label: 'Text' },
                { icon: Square, label: 'Button' },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  <Icon className="size-3.5" />
                  {label}
                </span>
              ))}
            </div>

            <div className="rounded-lg border border-dashed border-primary/40 bg-card p-4">
              <div className="mx-auto mb-3 h-2.5 w-24 rounded-full bg-foreground/80" />
              <div className="mx-auto mb-4 h-2 w-40 rounded-full bg-border" />
              <div className="flex justify-center gap-2">
                <div className="h-7 w-20 rounded-lg bg-primary" />
                <div className="h-7 w-20 rounded-lg border border-border bg-card" />
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-3">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Sparkles className="size-3.5 text-primary" />
                AI Prompt
              </div>
              <p className="rounded-md bg-secondary px-2.5 py-2 text-xs leading-5 text-muted-foreground">
                Add a Clerk Auth login form and style with Tailwind
              </p>
            </div>
          </div>
        </div>

        {/* Right: Code output */}
        <div className="flex flex-col bg-[#0F172A]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <span className="text-xs font-medium text-slate-400">
              login-form.tsx
            </span>
            <span className="ml-auto rounded-md bg-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
              Server Component
            </span>
          </div>
          <div className="flex-1 overflow-x-auto p-4 font-mono text-xs">
            <CodeLine>
              <span className="text-sky-400">export</span>
              <span className="text-slate-300"> </span>
              <span className="text-sky-400">default function</span>
              <span className="text-yellow-200"> LoginForm</span>
              <span className="text-slate-300">() {'{'}</span>
            </CodeLine>
            <CodeLine indent={1}>
              <span className="text-sky-400">return</span>
              <span className="text-slate-300"> (</span>
            </CodeLine>
            <CodeLine indent={2}>
              <span className="text-slate-500">{'<'}</span>
              <span className="text-emerald-400">form</span>
              <span className="text-violet-300"> className</span>
              <span className="text-slate-300">=</span>
              <span className="text-orange-300">{'"space-y-4"'}</span>
              <span className="text-slate-500">{'>'}</span>
            </CodeLine>
            <CodeLine indent={3}>
              <span className="text-slate-500">{'<'}</span>
              <span className="text-emerald-400">Input</span>
              <span className="text-violet-300"> type</span>
              <span className="text-slate-300">=</span>
              <span className="text-orange-300">{'"email"'}</span>
              <span className="text-slate-500"> {'/>'}</span>
            </CodeLine>
            <CodeLine indent={3}>
              <span className="text-slate-500">{'<'}</span>
              <span className="text-emerald-400">Button</span>
              <span className="text-violet-300"> variant</span>
              <span className="text-slate-300">=</span>
              <span className="text-orange-300">{'"primary"'}</span>
              <span className="text-slate-500">{'>'}</span>
            </CodeLine>
            <CodeLine indent={4}>
              <span className="text-slate-300">Sign in with Clerk</span>
            </CodeLine>
            <CodeLine indent={3}>
              <span className="text-slate-500">{'</'}</span>
              <span className="text-emerald-400">Button</span>
              <span className="text-slate-500">{'>'}</span>
            </CodeLine>
            <CodeLine indent={2}>
              <span className="text-slate-500">{'</'}</span>
              <span className="text-emerald-400">form</span>
              <span className="text-slate-500">{'>'}</span>
            </CodeLine>
            <CodeLine indent={1}>
              <span className="text-slate-300">)</span>
            </CodeLine>
            <CodeLine>
              <span className="text-slate-300">{'}'}</span>
            </CodeLine>
          </div>
        </div>
      </div>
    </div>
  )
}
