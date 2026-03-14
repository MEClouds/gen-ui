'use client'

import * as React from 'react'
import { AiChatSystem } from '../../../../packages/systems/ai-chat/ai-chat-system'
import type { ChatMessage } from '../../../../packages/systems/ai-chat/types'

export default function AiChatDemoPage() {
  const [value, setValue] = React.useState('')
  const [isStreaming, setIsStreaming] = React.useState(false)
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    { id: 'm1', role: 'system', content: 'You are a helpful assistant.', status: 'done' as const },
    { id: 'm2', role: 'assistant', content: 'Ask me anything about GenUI systems.', status: 'done' as const },
  ])

  const handleSend = async (nextValue: string) => {
    const userId = `u-${Date.now()}`
    const assistantId = `a-${Date.now() + 1}`

    setMessages((prev) => [
      ...prev,
      { id: userId, role: 'user', content: nextValue, status: 'done' as const },
      { id: assistantId, role: 'assistant', content: 'Thinking...', status: 'streaming' as const },
    ])
    setValue('')
    setIsStreaming(true)

    await new Promise((resolve) => setTimeout(resolve, 700))

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === assistantId
          ? { ...msg, content: `Generated response for: "${nextValue}"`, status: 'done' as const }
          : msg
      )
    )
    setIsStreaming(false)
  }

  return (
    <div className="mx-auto h-[calc(100vh-3rem)] max-w-4xl p-6">
      <div className="mb-4">
        <h1 className="text-3xl font-semibold">AI Chat Demo</h1>
        <p className="text-sm text-muted-foreground">Generic chat shell with streaming state and controlled composer.</p>
      </div>

      <AiChatSystem
        messages={messages}
        value={value}
        isStreaming={isStreaming}
        sendOnEnter
        maxInputLength={2000}
        header={<p className="text-sm font-medium">Assistant</p>}
        onChange={setValue}
        onSend={handleSend}
      />
    </div>
  )
}
