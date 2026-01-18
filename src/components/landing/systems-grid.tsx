'use client'
import { motion } from 'motion/react'
import {
  FileText,
  LayoutGrid,
  List,
  Table2,
  Paintbrush,
  MousePointerClick,
  Loader2,
  Sparkles,
  PanelLeft,
} from 'lucide-react'

const systems = [
  {
    id: 'form',
    name: 'GenericForm',
    description:
      'Schema-driven forms with Zod validation, field registry, and automatic error handling.',
    icon: FileText,
    color: 'from-violet-500 to-purple-600',
    features: ['Zod schemas', 'Field registry', 'Async validation'],
  },
  {
    id: 'grid',
    name: 'GenericGrid',
    description:
      'Intent-based layout system. Declare purpose, not CSS grid decisions.',
    icon: LayoutGrid,
    color: 'from-cyan-500 to-blue-600',
    features: ['Intent-based', 'Responsive', 'Gap control'],
  },
  {
    id: 'list',
    name: 'GenericList',
    description:
      'Schema-aware list rendering with grouping, sorting, and filtering built-in.',
    icon: List,
    color: 'from-emerald-500 to-teal-600',
    features: ['Grouping', 'Sorting', 'Virtualization'],
  },
  {
    id: 'table',
    name: 'GenericTable',
    description:
      'Full-featured data tables with sorting, filtering, pagination, and selection.',
    icon: Table2,
    color: 'from-orange-500 to-amber-600',
    features: ['Column config', 'Selection', 'Pagination'],
  },
  {
    id: 'renderer',
    name: 'GenericRenderer',
    description:
      'Type-safe data rendering with fallbacks, formatters, and error boundaries.',
    icon: Paintbrush,
    color: 'from-pink-500 to-rose-600',
    features: ['Type-safe', 'Fallbacks', 'Formatters'],
  },
  {
    id: 'action',
    name: 'ActionSystem',
    description:
      'Unified intent handling for user interactions. Buttons, links, and triggers.',
    icon: MousePointerClick,
    color: 'from-indigo-500 to-violet-600',
    features: ['Intent-based', 'Loading states', 'Confirmations'],
  },
  {
    id: 'state',
    name: 'StateBoundary',
    description:
      'State → UI mapping. Loading, error, empty, and success states handled.',
    icon: Loader2,
    color: 'from-yellow-500 to-orange-600',
    features: ['Loading UI', 'Error handling', 'Empty states'],
  },
  {
    id: 'motion',
    name: 'MotionSystem',
    description:
      'Declarative animations with reduced-motion support and preset transitions.',
    icon: Sparkles,
    color: 'from-fuchsia-500 to-pink-600',
    features: ['Presets', 'Reduced motion', 'Stagger'],
  },
  {
    id: 'layout',
    name: 'AppLayout',
    description:
      'Responsive layout primitives. Stack, sidebar, grid, and cluster patterns.',
    icon: PanelLeft,
    color: 'from-teal-500 to-cyan-600',
    features: ['Stack', 'Sidebar', 'Responsive'],
  },
]

export function SystemsGrid() {
  return (
    <section className="relative py-32 bg-[#0a0a0b]">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span
            className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider uppercase text-violet-400 bg-violet-500/10 rounded-full border border-violet-500/20"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            9 Core Systems
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Everything you need.
            <br />
            <span className="text-white/40">Nothing you don't.</span>
          </h2>
          <p
            className="max-w-2xl mx-auto text-lg text-white/50"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Each system is self-contained, fully typed, and installable via the
            registry. Copy what you need, own your code.
          </p>
        </motion.div>
      </div>

      {/* Systems grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {systems.map((system, index) => (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <SystemCard system={system} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

interface SystemCardProps {
  system: (typeof systems)[number]
}

function SystemCard({ system }: SystemCardProps) {
  const Icon = system.icon

  return (
    <div className="group relative h-full">
      {/* Hover glow */}
      <div
        className={`absolute -inset-0.5 bg-gradient-to-r ${system.color} rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`}
      />

      <div className="relative h-full p-6 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
        {/* Icon */}
        <div
          className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${system.color} mb-4`}
        >
          <Icon className="h-5 w-5 text-white" />
        </div>

        {/* Name */}
        <h3
          className="text-lg font-semibold text-white mb-2"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          {system.name}
        </h3>

        {/* Description */}
        <p
          className="text-sm text-white/50 mb-4 leading-relaxed"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          {system.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2">
          {system.features.map((feature) => (
            <span
              key={feature}
              className="px-2 py-1 text-xs text-white/40 bg-white/5 rounded border border-white/5"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
