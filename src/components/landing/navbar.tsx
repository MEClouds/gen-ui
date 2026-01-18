"use client"
import Link from 'next/link'
import { motion } from 'motion/react'
import { Box, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0a0a0b]/80 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Box className="size-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight text-white">GenUI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/50">
          <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
          <Link href="/demo" className="hover:text-white transition-colors">Demo</Link>
          <Link href="#systems" className="hover:text-white transition-colors">Systems</Link>
        </nav>

        <div className="flex items-center gap-4">
           <Link href="https://github.com/MEClouds/gen-ui" target="_blank" className="text-white/50 hover:text-white transition-colors">
              <Github className="size-5" />
           </Link>
           <Link href="/demo">
            <Button size="sm" className="bg-white text-black hover:bg-white/90">
              Launch Demo
            </Button>
           </Link>
        </div>
      </div>
    </motion.header>
  )
}
