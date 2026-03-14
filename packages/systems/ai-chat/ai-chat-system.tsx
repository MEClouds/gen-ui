import * as React from 'react'
import { GenericChatShell } from './generic-chat-shell'
import type { AiChatSystemProps, ChatMessage } from './types'

export function AiChatSystem<T extends ChatMessage>({
  messages,
  value,
  isStreaming = false,
  streamStatus = 'streaming',
  placeholder = 'Ask anything...',
  disabled = false,
  sendOnEnter = true,
  maxInputLength,
  showStreamState = true,
  autoScroll = true,
  emptyState,
  header,
  footer,
  onChange,
  onSend,
  onRetry,
  onMessageClick,
  className,
}: AiChatSystemProps<T>) {
  return (
    <GenericChatShell
      messages={messages}
      value={value}
      isStreaming={isStreaming}
      streamStatus={streamStatus}
      disabled={disabled}
      sendOnEnter={sendOnEnter}
      maxInputLength={maxInputLength}
      showStreamState={showStreamState}
      autoScroll={autoScroll}
      placeholder={placeholder}
      emptyState={emptyState}
      header={header}
      footer={footer}
      onChange={onChange}
      onSend={onSend}
      onRetry={onRetry}
      onMessageClick={onMessageClick}
      className={className}
    />
  )
}

export type { AiChatSystemProps, ChatMessage }
