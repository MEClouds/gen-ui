import { DocsPageLayout } from '@/components/docs/page-layout'

const api = [
  { prop: 'messages', type: 'ChatMessage[]', notes: 'Conversation timeline' },
  { prop: 'value', type: 'string', notes: 'Composer state' },
  { prop: 'isStreaming', type: 'boolean', notes: 'Streaming UI state' },
  { prop: 'sendOnEnter', type: 'boolean', notes: 'Enter submits, Shift+Enter adds newline' },
  { prop: 'maxInputLength', type: 'number', notes: 'Composer payload guardrail' },
  { prop: 'autoScroll', type: 'boolean', notes: 'Auto-follow latest message' },
  { prop: 'onSend', type: '(value) => Promise<void> | void', notes: 'Submit handler' },
  { prop: 'onRetry', type: '() => void', notes: 'Retry failed answer' },
]

export default function GenericChatShellDocs() {
  return (
    <DocsPageLayout
      title="Generic Chat Shell"
      description="Composable assistant shell with message rendering, tool calls, and stream state."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-chat-shell"
      api={api}
      prev={{ href: '/docs/systems/ai-chat', label: 'AI Chat Suite' }}
      endLabel="You reached the end of the docs."
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Usage</h2>
        <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-white/80">
          <pre>{`import { GenericChatShell } from "@/components/systems/ai-chat/generic-chat-shell"

<GenericChatShell
  messages={messages}
  value={prompt}
  isStreaming={isStreaming}
  onChange={setPrompt}
  onSend={handleSend}
  sendOnEnter
  maxInputLength={4000}
  onRetry={retry}
/>`}</pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
