import Link from 'next/link'
import { DocsPageLayout } from '@/components/docs/page-layout'

const api = [
  { prop: 'AiChatSystem', type: 'system', notes: 'Production chat shell with keyboard, stream, and retry controls' },
  { prop: 'generic-chat-shell', type: '/r/generic-chat-shell', notes: 'Thread shell + composer + streaming state' },
  { prop: 'generic-message-renderer', type: '/r/generic-message-renderer', notes: 'Role-aware message rendering' },
  { prop: 'generic-tool-call', type: '/r/generic-tool-call', notes: 'Tool-call execution card' },
  { prop: 'generic-stream-state', type: '/r/generic-stream-state', notes: 'Streaming lifecycle indicator' },
]

export default function AiChatSuiteDocs() {
  return (
    <DocsPageLayout
      title="AI Chat Suite"
      description="Composable chat primitives for assistants, tool calls, and streaming UX."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-chat-shell"
      api={api}
      prev={{ href: '/docs/systems/generic-checkout-flow', label: 'Checkout Flow' }}
      next={{ href: '/docs/systems/generic-chat-shell', label: 'Chat Shell' }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Architecture</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><code>AiChatSystem</code> is the high-level system for production chat UI.</li>
          <li>Message renderer handles role formatting, timestamps, and status.</li>
          <li>Tool call card supports status/result/error outputs.</li>
          <li>Stream state component surfaces token/status progress.</li>
          <li>Chat shell composes all parts with controlled input, auto-scroll, and retry.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">System Example</h2>
        <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-white/80">
          <pre>{`import { AiChatSystem } from "@/components/systems/ai-chat/ai-chat-system"

<AiChatSystem
  messages={messages}
  value={input}
  isStreaming={isStreaming}
  sendOnEnter
  maxInputLength={4000}
  onChange={setInput}
  onSend={handleSend}
  onRetry={retryLastMessage}
/>`}</pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Install Commands</h2>
        <div className="space-y-2 rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-fuchsia-300">
          <p>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-chat-shell</p>
          <p>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-message-renderer</p>
          <p>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-tool-call</p>
          <p>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-stream-state</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Demo</h2>
        <p>
          Live example: <Link href="/demo/ai-chat" className="text-white underline">AI chat demo</Link>.
        </p>
      </section>
    </DocsPageLayout>
  )
}
