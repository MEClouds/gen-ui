/**
 * GenUI Action Types
 * 
 * Type definitions for the Action system.
 */

import type { Intent } from '../core/types'

// ============================================================================
// Action Definition
// ============================================================================

/**
 * Action definition
 */
export interface ActionDef {
    /**
     * Unique action ID
     */
    id: string

    /**
     * Display label
     */
    label: string

    /**
     * Description/tooltip
     */
    description?: string

    /**
     * Icon component
     */
    icon?: React.ReactNode

    /**
     * Visual intent
     */
    intent?: Intent

    /**
     * Keyboard shortcut
     */
    shortcut?: string

    /**
     * Action handler
     */
    run: () => void | Promise<void>

    /**
     * Disabled state or function
     */
    disabled?: boolean | (() => boolean)

    /**
     * Hidden state or function
     */
    hidden?: boolean | (() => boolean)

    /**
     * Confirmation required
     */
    confirm?: ActionConfirmation

    /**
     * Loading state
     */
    loading?: boolean

    /**
     * Group ID for grouping actions
     */
    group?: string

    /**
     * Sort order within group
     */
    order?: number
}

/**
 * Action confirmation config
 */
export interface ActionConfirmation {
    /**
     * Confirmation title
     */
    title: string

    /**
     * Confirmation description
     */
    description?: string

    /**
     * Confirm button label
     */
    confirmLabel?: string

    /**
     * Cancel button label
     */
    cancelLabel?: string

    /**
     * Destructive action
     */
    destructive?: boolean
}

// ============================================================================
// Action Group
// ============================================================================

/**
 * Action group definition
 */
export interface ActionGroup {
    /**
     * Group ID
     */
    id: string

    /**
     * Group label
     */
    label?: string

    /**
     * Actions in this group
     */
    actions: ActionDef[]
}

// ============================================================================
// Action Trigger Props
// ============================================================================

/**
 * ActionButton props
 */
export interface ActionButtonProps {
    /**
     * Action definition
     */
    action: ActionDef

    /**
     * Button variant
     */
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'

    /**
     * Button size
     */
    size?: 'default' | 'sm' | 'lg' | 'icon'

    /**
     * Show label
     */
    showLabel?: boolean

    /**
     * Show icon
     */
    showIcon?: boolean

    /**
     * Custom class name
     */
    className?: string
}

/**
 * ActionMenu props
 */
export interface ActionMenuProps {
    /**
     * Actions to display
     */
    actions: ActionDef[]

    /**
     * Trigger element
     */
    trigger?: React.ReactNode

    /**
     * Menu alignment
     */
    align?: 'start' | 'center' | 'end'

    /**
     * Menu side
     */
    side?: 'top' | 'right' | 'bottom' | 'left'

    /**
     * Custom class name
     */
    className?: string
}

/**
 * ActionBar props
 */
export interface ActionBarProps {
    /**
     * Actions to display
     */
    actions: ActionDef[]

    /**
     * Maximum visible actions (rest go to overflow menu)
     */
    maxVisible?: number

    /**
     * Alignment
     */
    align?: 'start' | 'center' | 'end'

    /**
     * Gap between actions
     */
    gap?: 'sm' | 'md' | 'lg'

    /**
     * Custom class name
     */
    className?: string
}

// ============================================================================
// Action Context
// ============================================================================

/**
 * Action context value
 */
export interface ActionContextValue {
    /**
     * Execute an action by ID
     */
    execute: (actionId: string) => Promise<void>

    /**
     * Get action by ID
     */
    getAction: (actionId: string) => ActionDef | undefined

    /**
     * All registered actions
     */
    actions: ActionDef[]

    /**
     * Currently executing action ID
     */
    executingId: string | null
}
