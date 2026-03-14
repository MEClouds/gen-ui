import * as React from 'react'
import { cn } from '@/lib/utils'
import type { ChatMessage, GenericMessageRendererProps } from './types'

export function roleStyle(role: ChatMessage['role']): string {
  switch (role) {
    case 'assistant':
      return 'bg-muted text-foreground'
    case 'system':
      return 'bg-secondary text-secondary-foreground'
    case 'tool':
      return 'bg-accent text-accent-foreground'
    default:
      return 'bg-primary text-primary-foreground'
  }
}

function formatTimestamp(value?: string): string {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function GenericMessageRenderer<T extends ChatMessage>({
  message,
  showMeta = true,
  className,
}: GenericMessageRendererProps<T>) {
  const timestamp = formatTimestamp(message.createdAt)

  return (
    <article className={cn('max-w-[85%] rounded-lg border px-3 py-2 text-sm', roleStyle(message.role), className)}>
      <p className="whitespace-pre-wrap">{message.content}</p>
      {showMeta && (
        <footer className="mt-1 flex items-center gap-2 text-xs opacity-70">
          <span>{message.role}</span>
          {timestamp && <span>{timestamp}</span>}
          {message.status && <span>{message.status}</span>}
        </footer>
      )}
    </article>
  )
}

export type { GenericMessageRendererProps, ChatMessage }
