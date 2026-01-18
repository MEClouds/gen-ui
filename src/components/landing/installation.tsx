"use client"
import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Copy, Terminal } from 'lucide-react'
import { Button } from '@/components/ui/button'

const steps = [
  {
    step: 1,
    title: 'Install a system',
    description: 'Use the shadcn CLI to add GenUI systems directly to your project.',
    command: 'npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/form',
  },
  {
    step: 2,
    title: 'Handle peer dependencies',
    description: 'If you use React 19, enable legacy peer deps for compatibility with some primitives.',
    command: 'npm config set legacy-peer-deps true',
  },
  {
    step: 3,
    title: 'Start building',
    description: 'Import the system and start building complex logic with semi-atomic components.',
    command: "import { GenericForm } from '@/components/systems/generic-form/generic-form'",
  },
]

export function Installation() {
  return (
    <section className="relative py-32 bg-[#08080a]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-transparent to-[#0a0a0b]" />

      <div className="relative max-w-4xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider uppercase text-fuchsia-400 bg-fuchsia-500/10 rounded-full border border-fuchsia-500/20"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Get Started
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Three commands.
            <br />
            <span className="text-white/40">Zero config.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StepCard {...step} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white px-8 h-12 text-base font-semibold"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Read the Documentation
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

interface StepCardProps {
  step: number
  title: string
  description: string
  command: string
}

function StepCard({ step, title, description, command }: StepCardProps) {
  const [copied, setCopied] = useState(false)

  const copyCommand = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative">
      {/* Connector line */}
      {step < 3 && (
        <div className="absolute left-6 top-16 w-px h-6 bg-gradient-to-b from-white/20 to-transparent" />
      )}

      <div className="flex gap-6">
        {/* Step number */}
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-white/10 flex items-center justify-center">
          <span
            className="text-lg font-bold text-white"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            {step}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3
            className="text-lg font-semibold text-white mb-1"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {title}
          </h3>
          <p
            className="text-white/50 mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {description}
          </p>

          {/* Command */}
          <div className="relative group/cmd">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#0d0d0f] border border-white/10">
              <Terminal className="h-4 w-4 text-white/40" />
              <code
                className="flex-1 text-sm text-emerald-400"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {command}
              </code>
              <button
                onClick={copyCommand}
                className="p-1.5 rounded hover:bg-white/10 transition-colors"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 text-white/40 group-hover/cmd:text-white/60" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
