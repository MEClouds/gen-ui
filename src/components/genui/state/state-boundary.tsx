/**
 * GenUI StateBoundary
 * 
 * Standardized async state handling with accessible defaults.
 * Handles loading, empty, error, and success states declaratively.
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { AlertCircle, Inbox, RefreshCw, Loader2 } from 'lucide-react'
import type {
    StateBoundaryProps,
    LoadingSkeletonProps,
    EmptyStateProps,
    ErrorStateProps,
} from './types'

// ============================================================================
// Loading Skeleton Component
// ============================================================================

/**
 * LoadingSkeleton
 * 
 * Configurable loading skeleton for various content types.
 */
export function LoadingSkeleton({
    count = 3,
    variant = 'text',
    render,
    className,
}: LoadingSkeletonProps) {
    if (render) {
        return <>{render()}</>
    }

    const items = Array.from({ length: count }, (_, i) => i)

    switch (variant) {
        case 'card':
            return (
                <div className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', className)}>
                    {items.map((i) => (
                        <div key={i} className="rounded-lg border p-4 space-y-3">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-3 w-full" />
                            <Skeleton className="h-3 w-2/3" />
                        </div>
                    ))}
                </div>
            )

        case 'list':
            return (
                <div className={cn('space-y-3', className)}>
                    {items.map((i) => (
                        <div key={i} className="flex items-center gap-3">
                            <Skeleton className="size-10 rounded-full" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-1/3" />
                                <Skeleton className="h-3 w-2/3" />
                            </div>
                        </div>
                    ))}
                </div>
            )

        case 'table':
            return (
                <div className={cn('space-y-2', className)}>
                    <div className="flex gap-4 border-b pb-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-1/4" />
                    </div>
                    {items.map((i) => (
                        <div key={i} className="flex gap-4 py-2">
                            <Skeleton className="h-4 w-1/4" />
                            <Skeleton className="h-4 w-1/4" />
                            <Skeleton className="h-4 w-1/4" />
                            <Skeleton className="h-4 w-1/4" />
                        </div>
                    ))}
                </div>
            )

        case 'text':
        default:
            return (
                <div className={cn('space-y-2', className)}>
                    {items.map((i) => (
                        <Skeleton key={i} className="h-4 w-full" />
                    ))}
                </div>
            )
    }
}

// ============================================================================
// Empty State Component
// ============================================================================

/**
 * EmptyState
 * 
 * Friendly empty state with optional action.
 */
export function EmptyState({
    title = 'No data',
    description = 'There is nothing to display yet.',
    icon,
    action,
    className,
}: EmptyStateProps) {
    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center py-12 px-4 text-center',
                className
            )}
            role="status"
            aria-label={title}
        >
            <div className="mb-4 text-muted-foreground">
                {icon ?? <Inbox className="size-12" strokeWidth={1.5} />}
            </div>

            <h3 className="text-lg font-semibold mb-1">{title}</h3>

            {description && (
                <p className="text-sm text-muted-foreground max-w-sm mb-4">
                    {description}
                </p>
            )}

            {action && (
                <Button onClick={action.onClick} variant="outline">
                    {action.label}
                </Button>
            )}
        </div>
    )
}

// ============================================================================
// Error State Component
// ============================================================================

/**
 * ErrorState
 * 
 * Error display with optional retry action.
 */
export function ErrorState<E = Error>({
    error,
    title = 'Something went wrong',
    onRetry,
    retryLabel = 'Try again',
    showDetails = false,
    className,
}: ErrorStateProps<E>) {
    const errorMessage = error instanceof Error
        ? error.message
        : typeof error === 'string'
            ? error
            : 'An unexpected error occurred'

    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center py-12 px-4 text-center',
                className
            )}
            role="alert"
            aria-label={title}
        >
            <div className="mb-4 text-destructive">
                <AlertCircle className="size-12" strokeWidth={1.5} />
            </div>

            <h3 className="text-lg font-semibold mb-1">{title}</h3>

            {showDetails && (
                <p className="text-sm text-muted-foreground max-w-sm mb-4 font-mono">
                    {errorMessage}
                </p>
            )}

            {onRetry && (
                <Button onClick={onRetry} variant="outline">
                    <RefreshCw className="size-4" />
                    {retryLabel}
                </Button>
            )}
        </div>
    )
}

// ============================================================================
// StateBoundary Component
// ============================================================================

/**
 * StateBoundary
 * 
 * Declarative async state handling with accessible defaults.
 * 
 * @example
 * ```tsx
 * <StateBoundary
 *   state={query}
 *   loading={<LoadingSkeleton variant="card" />}
 *   empty={<EmptyState title="No items" />}
 *   error={({ error, retry }) => <ErrorState error={error} onRetry={retry} />}
 * >
 *   {({ data }) => <ItemList items={data} />}
 * </StateBoundary>
 * ```
 */
export function StateBoundary<T, E = Error>({
    state,
    children,
    loading,
    empty,
    error,
    onRetry,
    isEmpty: customIsEmpty,
    loadingDelay = 0,
    minLoadingDuration = 0,
    keepPreviousData = false,
    className,
    loadingLabel = 'Loading...',
    errorLabel = 'Error occurred',
}: StateBoundaryProps<T, E>) {
    const [showLoading, setShowLoading] = React.useState(false)
    const [previousData, setPreviousData] = React.useState<T | undefined>(undefined)
    const loadingStartTime = React.useRef<number | null>(null)

    // Normalize state
    const isLoading = state.isLoading ?? state.isPending ?? false
    const isError = state.isError ?? !!state.error
    const data = state.data

    // Handle loading delay
    React.useEffect(() => {
        if (isLoading) {
            if (loadingDelay > 0) {
                const timer = setTimeout(() => {
                    setShowLoading(true)
                    loadingStartTime.current = Date.now()
                }, loadingDelay)
                return () => clearTimeout(timer)
            } else {
                setShowLoading(true)
                loadingStartTime.current = Date.now()
            }
        } else {
            if (minLoadingDuration > 0 && loadingStartTime.current) {
                const elapsed = Date.now() - loadingStartTime.current
                const remaining = minLoadingDuration - elapsed
                if (remaining > 0) {
                    const timer = setTimeout(() => {
                        setShowLoading(false)
                        loadingStartTime.current = null
                    }, remaining)
                    return () => clearTimeout(timer)
                }
            }
            setShowLoading(false)
            loadingStartTime.current = null
        }
    }, [isLoading, loadingDelay, minLoadingDuration])

    // Store previous data
    React.useEffect(() => {
        if (data !== undefined) {
            setPreviousData(data)
        }
    }, [data])

    // Check if data is empty
    const checkIsEmpty = (value: T | undefined): boolean => {
        if (value === undefined || value === null) return true
        if (customIsEmpty) return customIsEmpty(value)
        if (Array.isArray(value)) return value.length === 0
        if (typeof value === 'object') return Object.keys(value).length === 0
        return false
    }

    // Determine which data to use
    const displayData = keepPreviousData && isLoading && previousData !== undefined
        ? previousData
        : data

    // Render loading state
    if (showLoading && !keepPreviousData) {
        return (
            <div className={className} role="status" aria-label={loadingLabel}>
                {loading ?? (
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="size-8 animate-spin text-muted-foreground" />
                    </div>
                )}
            </div>
        )
    }

    // Render error state
    if (isError && state.error) {
        const errorContent = typeof error === 'function'
            ? error({ error: state.error as E, retry: onRetry })
            : error

        return (
            <div className={className} role="alert" aria-label={errorLabel}>
                {errorContent ?? (
                    <ErrorState
                        error={state.error as E}
                        onRetry={onRetry}
                    />
                )}
            </div>
        )
    }

    // Render empty state
    if (!isLoading && checkIsEmpty(displayData)) {
        return (
            <div className={className}>
                {empty ?? <EmptyState />}
            </div>
        )
    }

    // Render success state
    if (displayData !== undefined) {
        const content = typeof children === 'function'
            ? children({ data: displayData })
            : children

        return (
            <div className={cn(className, isLoading && keepPreviousData && 'opacity-60')}>
                {content}
            </div>
        )
    }

    // Fallback to loading
    return (
        <div className={className} role="status" aria-label={loadingLabel}>
            {loading ?? (
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="size-8 animate-spin text-muted-foreground" />
                </div>
            )}
        </div>
    )
}

// ============================================================================
// Exports
// ============================================================================

export type { StateBoundaryProps, LoadingSkeletonProps, EmptyStateProps, ErrorStateProps }
