/**
 * GenUI State Types
 * 
 * Type definitions for the StateBoundary system.
 */

import type { QueryState, RenderProp } from '../core/types'

// ============================================================================
// State Boundary Configuration
// ============================================================================

/**
 * StateBoundary props
 */
export interface StateBoundaryProps<T, E = Error> {
    /**
     * Async state to handle
     * Compatible with TanStack Query, SWR, or custom async state
     */
    state: Partial<QueryState<T, E>> | {
        data?: T
        error?: E | null
        isLoading?: boolean
        isPending?: boolean
        isError?: boolean
        isSuccess?: boolean
    }

    /**
     * Content to render when data is available
     */
    children: RenderProp<{ data: T }>

    /**
     * Content to render while loading
     */
    loading?: React.ReactNode

    /**
     * Content to render when empty (data is null/undefined/empty array)
     */
    empty?: React.ReactNode

    /**
     * Content to render on error
     */
    error?: RenderProp<{ error: E; retry?: () => void }>

    /**
     * Retry function for error state
     */
    onRetry?: () => void

    /**
     * Custom empty check function
     */
    isEmpty?: (data: T) => boolean

    /**
     * Delay before showing loading state (prevents flash)
     */
    loadingDelay?: number

    /**
     * Minimum loading duration (prevents flash)
     */
    minLoadingDuration?: number

    /**
     * Keep showing previous data while loading new data
     */
    keepPreviousData?: boolean

    /**
     * Custom class name for wrapper
     */
    className?: string

    /**
     * Accessible label for loading state
     */
    loadingLabel?: string

    /**
     * Accessible label for error state
     */
    errorLabel?: string
}

// ============================================================================
// Loading State Configuration
// ============================================================================

/**
 * Loading skeleton props
 */
export interface LoadingSkeletonProps {
    /**
     * Number of skeleton items
     */
    count?: number

    /**
     * Skeleton variant
     */
    variant?: 'text' | 'card' | 'list' | 'table' | 'custom'

    /**
     * Custom skeleton renderer
     */
    render?: () => React.ReactNode

    /**
     * Custom class name
     */
    className?: string
}

// ============================================================================
// Empty State Configuration
// ============================================================================

/**
 * Empty state props
 */
export interface EmptyStateProps {
    /**
     * Title text
     */
    title?: string

    /**
     * Description text
     */
    description?: string

    /**
     * Icon to display
     */
    icon?: React.ReactNode

    /**
     * Action button
     */
    action?: {
        label: string
        onClick: () => void
    }

    /**
     * Custom class name
     */
    className?: string
}

// ============================================================================
// Error State Configuration
// ============================================================================

/**
 * Error state props
 */
export interface ErrorStateProps<E = Error> {
    /**
     * Error object
     */
    error: E

    /**
     * Title text
     */
    title?: string

    /**
     * Retry handler
     */
    onRetry?: () => void

    /**
     * Retry button label
     */
    retryLabel?: string

    /**
     * Show error details
     */
    showDetails?: boolean

    /**
     * Custom class name
     */
    className?: string
}
