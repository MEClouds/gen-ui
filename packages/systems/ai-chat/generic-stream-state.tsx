import { cn } from '@/lib/utils'
import type { GenericStreamStateProps } from './types'

export function streamStateLabel(status: GenericStreamStateProps['status']): string {
  switch (status) {
    case 'pending':
      return 'Queued'
    case 'streaming':
      return 'Streaming'
    case 'done':
      return 'Complete'
    case 'error':
      return 'Error'
    default:
      return 'Idle'
  }
}

export function GenericStreamState({
  status,
  tokenCount,
  elapsedMs,
  error,
  className,
}: GenericStreamStateProps) {
  return (
    <div className={cn('flex items-center gap-3 rounded border bg-card px-3 py-2 text-xs text-card-foreground', className)}>
      <span className="font-medium">{streamStateLabel(status)}</span>
      {typeof tokenCount === 'number' && <span>{tokenCount} tokens</span>}
      {typeof elapsedMs === 'number' && <span>{elapsedMs} ms</span>}
      {error && <span className="text-red-500">{error}</span>}
    </div>
  )
}

export type { GenericStreamStateProps }
