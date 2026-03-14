import * as React from 'react'
import { cn } from '@/lib/utils'
import { GenericMessageRenderer } from './generic-message-renderer'
import { GenericToolCall } from './generic-tool-call'
import { GenericStreamState } from './generic-stream-state'
import type { ChatMessage, GenericChatShellProps } from './types'

export function canSubmitMessage(value: string, disabled?: boolean, maxInputLength?: number): boolean {
  if (disabled) return false
  const next = value.trim()
  if (!next) return false
  if (typeof maxInputLength === 'number' && next.length > maxInputLength) return false
  return true
}

export function GenericChatShell<T extends ChatMessage>({
  messages,
  value,
  isStreaming = false,
  streamStatus = 'streaming',
  disabled = false,
  sendOnEnter = true,
  maxInputLength,
  showStreamState = true,
  autoScroll = true,
  placeholder = 'Ask anything...',
  emptyState,
  header,
  footer,
  onChange,
  onSend,
  onRetry,
  onMessageClick,
  className,
}: GenericChatShellProps<T>) {
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const submitAllowed = canSubmitMessage(value, disabled || isStreaming, maxInputLength)

  React.useEffect(() => {
    if (!autoScroll) return
    const node = bodyRef.current
    if (!node) return
    node.scrollTop = node.scrollHeight
  }, [messages, isStreaming, autoScroll])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const nextValue = value.trim()
    if (!canSubmitMessage(nextValue, disabled || isStreaming, maxInputLength)) return
    await onSend(nextValue)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!sendOnEnter) return
    if (event.key !== 'Enter' || event.shiftKey) return
    event.preventDefault()
    if (submitAllowed) {
      void onSend(value.trim())
    }
  }

  const lastMessage = messages[messages.length - 1]

  return (
    <section className={cn('flex h-full min-h-[520px] flex-col rounded-xl border bg-background text-foreground', className)}>
      {header && <div className="border-b bg-card p-3 text-card-foreground">{header}</div>}
      <div ref={bodyRef} className="flex-1 space-y-3 overflow-auto bg-background p-4 text-foreground">
        {messages.length === 0 && (
          <div className="text-sm text-muted-foreground">{emptyState ?? 'No messages yet.'}</div>
        )}

        {messages.map((message) => (
          <div key={message.id} className="space-y-2" onClick={() => onMessageClick?.(message)}>
            <GenericMessageRenderer message={message} />
            {message.toolCalls?.map((toolCall) => <GenericToolCall key={toolCall.id} toolCall={toolCall} />)}
          </div>
        ))}

        {isStreaming && showStreamState && <GenericStreamState status={streamStatus} />}

        {lastMessage?.status === 'error' && (
          <button type="button" className="rounded border px-3 py-1.5 text-xs text-foreground" onClick={onRetry} disabled={!onRetry}>
            Retry last response
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="border-t bg-card p-3 text-card-foreground">
        <div className="flex gap-2">
          <textarea
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            className="min-h-[44px] flex-1 resize-none rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={!submitAllowed}
            className="rounded-md border px-4 py-2 text-sm font-medium text-foreground hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send
          </button>
        </div>
        {typeof maxInputLength === 'number' && (
          <p className="mt-1 text-right text-xs text-muted-foreground">
            {value.length}/{maxInputLength}
          </p>
        )}
      </form>
      {footer && <div className="border-t bg-card p-3 text-card-foreground">{footer}</div>}
    </section>
  )
}

export type { GenericChatShellProps, ChatMessage }
