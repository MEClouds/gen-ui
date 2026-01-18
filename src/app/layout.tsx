import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'GenUI - Registry-based UI Infrastructure',
  description: 'Headless, type-safe, and modular systems for React.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={cn(inter.variable, "min-h-screen bg-[#0a0a0b] font-sans antialiased")}>
        {children}
      </body>
    </html>
  )
}
