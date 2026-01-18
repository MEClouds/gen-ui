'use client'
import { motion } from 'motion/react'
import { Check, X } from 'lucide-react'

const principles = [
  {
    title: 'Registry-based distribution',
    description:
      'Install via npx, copy into your repo. No node_modules bloat, no version conflicts. You own the code.',
    do: 'npx genui add form',
    dont: 'npm install @genui/form',
  },
  {
    title: 'Headless-first architecture',
    description:
      'Zero styling opinions. Works with Tailwind, CSS Modules, styled-components, or vanilla CSS.',
    do: 'Bring your own design system',
    dont: 'Fight against opinionated styles',
  },
  {
    title: 'Schema-driven APIs',
    description:
      'Zod schemas define your data. Forms, tables, and lists derive their behavior from types.',
    do: 'Define once, use everywhere',
    dont: 'Repeat validation logic',
  },
  {
    title: 'Intent over implementation',
    description:
      'Declare what you want, not how to build it. intent="primary" instead of className="bg-blue-500".',
    do: '<Action intent="destructive" />',
    dont: '<Button className="bg-red-500" />',
  },
]

export function Philosophy() {
  return (
    <section className="relative py-32 bg-[#08080a]">
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-transparent to-[#0a0a0b]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span
            className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider uppercase text-cyan-400 bg-cyan-500/10 rounded-full border border-cyan-500/20"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Philosophy
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Not a component library.
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              The layer above it.
            </span>
          </h2>
        </motion.div>

        {/* Principles grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300" />

              <div className="relative p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
                <h3
                  className="text-xl font-semibold text-white mb-3"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {principle.title}
                </h3>
                <p
                  className="text-white/50 mb-6 leading-relaxed"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {principle.description}
                </p>

                {/* Do / Don't */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <Check className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    <code
                      className="text-sm text-emerald-300"
                      style={{ fontFamily: 'JetBrains Mono, monospace' }}
                    >
                      {principle.do}
                    </code>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
                    <X className="h-4 w-4 text-red-400 flex-shrink-0" />
                    <code
                      className="text-sm text-red-300 line-through opacity-60"
                      style={{ fontFamily: 'JetBrains Mono, monospace' }}
                    >
                      {principle.dont}
                    </code>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
