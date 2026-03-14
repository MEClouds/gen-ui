import * as React from 'react'
import { cn } from '@/lib/utils'
import type { GenericToolCallProps, ToolCallEntry } from './types'

function statusClass(status: ToolCallEntry['status']): string {
  switch (status) {
    case 'done':
      return 'text-emerald-500'
    case 'error':
      return 'text-red-500'
    case 'running':
      return 'text-amber-500'
    default:
      return 'text-muted-foreground'
  }
}

export function GenericToolCall<T extends ToolCallEntry>({
  toolCall,
  collapsible = true,
  defaultCollapsed = false,
  className,
}: GenericToolCallProps<T>) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed)

  return (
    <section className={cn('rounded-md border p-3 text-sm', className)}>
      <header className="flex items-center justify-between gap-2">
        <div>
          <p className="font-medium">{toolCall.name}</p>
          <p className={cn('text-xs', statusClass(toolCall.status))}>{toolCall.status}</p>
        </div>
        {collapsible && (
          <button type="button" className="rounded border px-2 py-1 text-xs" onClick={() => setCollapsed((v) => !v)}>
            {collapsed ? 'Expand' : 'Collapse'}
          </button>
        )}
      </header>

      {!collapsed && (
        <div className="mt-2 space-y-2">
          {toolCall.input && <pre className="overflow-auto rounded bg-muted p-2 text-xs">{toolCall.input}</pre>}
          {toolCall.result?.output && <pre className="overflow-auto rounded bg-muted p-2 text-xs">{toolCall.result.output}</pre>}
          {toolCall.result?.error && <p className="text-xs text-red-500">{toolCall.result.error}</p>}
        </div>
      )}
    </section>
  )
}

export type { GenericToolCallProps, ToolCallEntry }
