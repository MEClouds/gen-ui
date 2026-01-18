'use client'
import { motion } from 'motion/react'
import { Github, Twitter, BookOpen } from 'lucide-react'

const links = {
  product: [
    { label: 'Documentation', href: '#' },
    { label: 'Components', href: '#' },
    { label: 'Examples', href: '#' },
    { label: 'Changelog', href: '#' },
  ],
  resources: [
    { label: 'Getting Started', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Migration Guide', href: '#' },
    { label: 'FAQ', href: '#' },
  ],
  community: [
    { label: 'GitHub', href: '#' },
    { label: 'Discord', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'Contributing', href: '#' },
  ],
}

export function Footer() {
  return (
    <footer className="relative bg-[#0a0a0b] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center">
                  <span
                    className="text-sm font-bold text-white"
                    style={{ fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    G
                  </span>
                </div>
                <span
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  GenUI
                </span>
              </div>
              <p
                className="text-white/50 mb-6 max-w-sm leading-relaxed"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Registry-first, headless UI infrastructure for React. The
                meta-layer above your component library.
              </p>

              {/* Social links */}
              <div className="flex gap-3">
                <a
                  href="#"
                  className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <Github className="h-5 w-5 text-white/60" />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <Twitter className="h-5 w-5 text-white/60" />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <BookOpen className="h-5 w-5 text-white/60" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h4
                className="text-sm font-semibold text-white mb-4 uppercase tracking-wider"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/50 hover:text-white transition-colors"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-sm text-white/40"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            © 2025 GenUI. Open source under MIT license.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-white/40 hover:text-white/60 transition-colors"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-white/40 hover:text-white/60 transition-colors"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
