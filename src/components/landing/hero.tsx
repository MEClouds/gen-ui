"use client"
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Layers, Zap, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

const codeSnippet = `import { GenericForm } from '@/components/systems/generic-form/generic-form'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  role: z.enum(['admin', 'user']),
})

<GenericForm
  schema={schema}
  onSubmit={handleSubmit}
  fields={{
    email: { type: 'email', label: 'Email' },
    role: { type: 'select', label: 'Role' },
  }}
/>`

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a0a0b]">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-violet-600/20 via-transparent to-transparent blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tl from-cyan-500/15 via-transparent to-transparent blur-3xl" />
        <div className="absolute top-1/4 right-1/3 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-fuchsia-500/10 via-transparent to-transparent blur-2xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span
              className="text-sm font-medium text-white/70"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              v0.0.1 — Now Available
            </span>
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <span className="block italic font-light opacity-50 mb-2 text-4xl">Introducing</span>
            <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              GenUI Systems
            </span>
          </h1>
          <p
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/50 leading-relaxed"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Ready-to-use React infrastructure for building complex dashboard apps. 
            Smart forms, polymorphic tables, and intent-based layouts — all local to your codebase.
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Link href="/demo">
            <Button
              size="lg"
              className="group bg-white text-black hover:bg-white/90 px-8 h-12 text-base font-semibold"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              View Preview
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 text-black hover:bg-white/50 cursor-pointer px-8 h-12 text-sm font-medium"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
            onClick={() => {
              navigator.clipboard.writeText('npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-form')
            }}
          >
            npx shadcn add ...
          </Button>
        </motion.div>


        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {[
            { icon: Layers, label: 'Registry-based' },
            { icon: Zap, label: 'Zero runtime deps' },
            { icon: Shield, label: 'Fully typed' },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10"
            >
              <Icon className="h-4 w-4 text-violet-400" />
              <span
                className="text-sm text-white/70"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Code preview */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-2xl blur-xl opacity-50" />

          {/* Code window */}
          <div className="relative rounded-xl border border-white/10 bg-[#0d0d0f] overflow-hidden shadow-2xl">
            {/* Window header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span
                className="ml-4 text-xs text-white/40"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                form-example.tsx
              </span>
            </div>

            {/* Code content */}
            <div className="p-6 overflow-x-auto">
              <pre
                className="text-sm leading-relaxed"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                <code>
                  {codeSnippet.split('\n').map((line, i) => (
                    <div key={i} className="flex">
                      <span className="w-8 text-white/20 select-none">
                        {i + 1}
                      </span>
                      <span className="text-white/80">
                        {highlightSyntax(line)}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function highlightSyntax(line: string): React.ReactNode {
  // Escape HTML characters first to prevent them from being parsed as tags
  let result = line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Strings
  result = result.replace(
    /('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)/g,
    '<span class="text-emerald-400">$1</span>',
  )

  // Keywords
  const keywords = ['import', 'from', 'const', 'export', 'return', 'async', 'await']
  keywords.forEach((kw) => {
    result = result.replace(
      new RegExp(`\\b${kw}\\b`, 'g'),
      `<span class="text-violet-400">${kw}</span>`,
    )
  })

  // JSX/Components (tags like <GenericForm or </GenericForm)
  result = result.replace(
    /(&lt;)(\/)?([a-zA-Z][\w-]*)/g,
    '$1$2<span class="text-cyan-400">$3</span>',
  )

  // Types/Globals
  const types = ['z', 'string', 'email', 'enum', 'boolean']
  types.forEach((t) => {
    result = result.replace(
      new RegExp(`\\b${t}\\b`, 'g'),
      `<span class="text-blue-400">${t}</span>`,
    )
  })

  return <span dangerouslySetInnerHTML={{ __html: result }} />
}
