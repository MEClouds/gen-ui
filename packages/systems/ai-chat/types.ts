import type { Identifiable } from '../core/types'

export type ChatRole = 'user' | 'assistant' | 'system' | 'tool'

export type ChatMessageStatus = 'pending' | 'streaming' | 'done' | 'error'

export interface ToolCallResult {
  ok: boolean
  output?: string
  error?: string
  latencyMs?: number
}

export interface ToolCallEntry extends Identifiable {
  name: string
  input?: string
  status: 'pending' | 'running' | 'done' | 'error'
  result?: ToolCallResult
}

export interface ChatMessage extends Identifiable {
  role: ChatRole
  content: string
  createdAt?: string
  status?: ChatMessageStatus
  toolCalls?: ToolCallEntry[]
}

export interface GenericMessageRendererProps<T extends ChatMessage> {
  message: T
  showMeta?: boolean
  className?: string
}

export interface GenericToolCallProps<T extends ToolCallEntry> {
  toolCall: T
  collapsible?: boolean
  defaultCollapsed?: boolean
  className?: string
}

export interface GenericStreamStateProps {
  status: ChatMessageStatus
  tokenCount?: number
  elapsedMs?: number
  error?: string
  className?: string
}

export interface GenericChatShellProps<T extends ChatMessage> {
  messages: T[]
  value: string
  isStreaming?: boolean
  streamStatus?: ChatMessageStatus
  disabled?: boolean
  sendOnEnter?: boolean
  maxInputLength?: number
  showStreamState?: boolean
  autoScroll?: boolean
  placeholder?: string
  emptyState?: React.ReactNode
  header?: React.ReactNode
  footer?: React.ReactNode
  onChange: (value: string) => void
  onSend: (value: string) => void | Promise<void>
  onRetry?: () => void
  onMessageClick?: (message: T) => void
  className?: string
}

export interface AiChatSystemProps<T extends ChatMessage> {
  messages: T[]
  value: string
  isStreaming?: boolean
  streamStatus?: ChatMessageStatus
  placeholder?: string
  disabled?: boolean
  sendOnEnter?: boolean
  maxInputLength?: number
  showStreamState?: boolean
  autoScroll?: boolean
  emptyState?: React.ReactNode
  header?: React.ReactNode
  footer?: React.ReactNode
  onChange: (value: string) => void
  onSend: (value: string) => void | Promise<void>
  onRetry?: () => void
  onMessageClick?: (message: T) => void
  className?: string
}
