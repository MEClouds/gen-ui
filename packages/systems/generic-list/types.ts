/**
 * GenUI List Types
 * 
 * Type definitions for the GenericList system.
 */

import type { Identifiable, SelectionMode, SpacingToken, RenderProp } from '../core/types'

// ============================================================================
// List Item Schema
// ============================================================================

/**
 * Schema field definition for list items
 */
export interface ListFieldSchema {
    /**
     * Field key in data object
     */
    key: string

    /**
     * Display label
     */
    label?: string

    /**
     * Field type for rendering
     */
    type?: 'text' | 'number' | 'date' | 'boolean' | 'badge' | 'avatar' | 'custom'

    /**
     * Custom renderer
     */
    render?: (value: unknown, item: Record<string, unknown>) => React.ReactNode

    /**
     * Hide this field
     */
    hidden?: boolean

    /**
     * Field position
     */
    position?: 'primary' | 'secondary' | 'meta' | 'trailing'
}

/**
 * List schema definition
 */
export interface ListSchema {
    /**
     * Primary field (main title)
     */
    primary: string | ListFieldSchema

    /**
     * Secondary field (subtitle)
     */
    secondary?: string | ListFieldSchema

    /**
     * Meta fields (additional info)
     */
    meta?: (string | ListFieldSchema)[]

    /**
     * Avatar/image field
     */
    avatar?: string | ListFieldSchema

    /**
     * Trailing content
     */
    trailing?: string | ListFieldSchema
}

// ============================================================================
// List Configuration
// ============================================================================

/**
 * GenericList props
 */
export interface GenericListProps<T extends Identifiable> {
    /**
     * Data items to display
     */
    data: T[]

    /**
     * Schema for rendering items
     */
    schema: ListSchema

    /**
     * Selection mode
     */
    selectable?: SelectionMode

    /**
     * Selected item IDs
     */
    selected?: Set<string | number>

    /**
     * Selection change handler
     */
    onSelectionChange?: (selected: Set<string | number>) => void

    /**
     * Item click handler
     */
    onItemClick?: (item: T) => void

    /**
     * Enable virtualization for large lists
     */
    virtualized?: boolean

    /**
     * Estimated item height for virtualization
     */
    estimatedItemHeight?: number

    /**
     * Gap between items
     */
    gap?: SpacingToken

    /**
     * List variant
     */
    variant?: 'default' | 'card' | 'compact' | 'separated'

    /**
     * Show dividers between items
     */
    dividers?: boolean

    /**
     * Custom item renderer
     */
    renderItem?: RenderProp<{ item: T; index: number; isSelected: boolean }>

    /**
     * Custom empty state
     */
    renderEmpty?: React.ReactNode

    /**
     * Custom loading state
     */
    renderLoading?: React.ReactNode

    /**
     * Loading state
     */
    isLoading?: boolean

    /**
     * Custom class name
     */
    className?: string

    /**
     * Item class name
     */
    itemClassName?: string

    /**
     * Keyboard navigation
     */
    keyboardNavigation?: boolean

    /**
     * Accessible label
     */
    'aria-label'?: string
}

/**
 * List item render props
 */
export interface ListItemRenderProps<T> {
    item: T
    index: number
    isSelected: boolean
    onSelect: () => void
    onDeselect: () => void
    onToggle: () => void
}
