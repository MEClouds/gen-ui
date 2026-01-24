"use client"

import React from 'react'
import { cn } from '@/lib/utils'
import { Check, Copy } from 'lucide-react'

interface CodeBlockProps {
  code: string
  language?: string
  className?: string
  showLines?: boolean
}

export function CodeBlock({ code, className, showLines = true }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn("relative group rounded-xl border border-white/10 bg-[#0d0d0f] overflow-hidden", className)}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <button
          onClick={copyToClipboard}
          className="p-1.5 rounded-md hover:bg-white/10 text-white/40 hover:text-white transition-colors"
        >
          {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm leading-relaxed font-mono">
          <code>
            {code.trim().split('\n').map((line, i) => (
              <div key={i} className="flex">
                {showLines && (
                  <span className="w-8 text-white/20 select-none text-right pr-4">
                    {i + 1}
                  </span>
                )}
                <span className="text-white/80 whitespace-pre">
                  {highlightLine(line)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}

function highlightLine(line: string): React.ReactNode {
  if (!line.trim()) return line

  // Tokenize the line using regex
  // This approach is safer than recursive replacement as it handles everything in one pass
  const tokens = line.split(/(\/\/.*|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`|\b(?:import|from|export|function|return|const|async|await|default|type|interface|enum|as|new)\b|\b(?:z|string|email|boolean|number|any|void|Promise)\b|<[\/]?[\w-]+|\s[\w-]+(?==)|[\{\}\[\]\(\)\.,;])/)

  return tokens.map((token, i) => {
    if (!token) return null

    // 1. Comments
    if (token.startsWith('//')) {
      return <span key={i} className="text-white/30">{token}</span>
    }

    // 2. Strings
    if (/^(['"`]).*\1$/.test(token)) {
      return <span key={i} className="text-emerald-400">{token}</span>
    }

    // 3. Keywords
    const keywords = ['import', 'from', 'export', 'function', 'return', 'const', 'async', 'await', 'default', 'type', 'interface', 'enum', 'as', 'new']
    if (keywords.includes(token)) {
      return <span key={i} className="text-violet-400">{token}</span>
    }

    // 4. Types
    const types = ['z', 'string', 'email', 'boolean', 'number', 'any', 'void', 'Promise']
    if (types.includes(token.trim())) {
      return <span key={i} className="text-blue-400">{token}</span>
    }

    // 5. JSX Components
    if (token.startsWith('<')) {
      return <span key={i} className="text-cyan-400">{token}</span>
    }

    // 6. Props (matches " name" before "=")
    if (/^\s[\w-]+$/.test(token)) {
      return <span key={i} className="text-orange-300">{token}</span>
    }

    // 7. Punctuation
    if (/[\{\}\[\]\(\)\.,;]/.test(token)) {
      return <span key={i} className="text-white/40">{token}</span>
    }

    return token
  })
}
