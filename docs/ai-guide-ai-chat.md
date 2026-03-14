# GenUI AI Guide: AI Chat

Purpose: This guide gives an AI enough context to generate production‑ready chat templates using GenUI AI Chat systems.

## Installation For AI IDEs
1. Initialize shadcn/ui (if not already initialized):
```
npx shadcn@latest init
```
2. Add the system you need from the registry:
```
npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/<system>
```
3. Import the generated system from:
```
@/components/systems/<system>/<system>
```

Registry base URL:
```
https://gen-ui-eta-two.vercel.app/r/<system>
```

AI Chat slugs:
- `ai-chat-system`
- `generic-chat-shell`
- `generic-message-renderer`
- `generic-tool-call`
- `generic-stream-state`

## System: AiChatSystem
Import:
```
import { AiChatSystem } from "@/components/systems/ai-chat/ai-chat-system"
```

Best practices:
- Keep transport/state management outside and pass controlled props.
- Use `isStreaming` and per-message status for responsive chat UX.
- Enable `sendOnEnter` for desktop-heavy workflows; keep Shift+Enter for multiline.
- Use `maxInputLength` to avoid oversized prompt payloads.

Minimal template:
```tsx
import { AiChatSystem } from "@/components/systems/ai-chat/ai-chat-system"

<AiChatSystem
  messages={messages}
  value={prompt}
  isStreaming={isStreaming}
  sendOnEnter
  maxInputLength={4000}
  onChange={setPrompt}
  onSend={handleSend}
/>
```

## Building Blocks
- `GenericChatShell`: full shell with list, input, streaming, and send callback.
- `GenericMessageRenderer`: role/status-aware message row.
- `GenericToolCall`: render tool execution blocks.
- `GenericStreamState`: render transport/streaming state.

## Suggested Flow
1. Keep transport and retry logic outside UI systems.
2. Persist messages server-side and hydrate shell with controlled `messages`.
3. Store `toolCalls` per assistant message so tool output is reproducible.

