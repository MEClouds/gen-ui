/**
 * GenUI Core Types
 * 
 * Foundation type definitions for the GenUI infrastructure system.
 * These types are used across all GenUI systems.
 */

import type { z } from 'zod'

// ============================================================================
// Schema Types
// ============================================================================

/**
 * Represents any Zod schema type
 */
export type AnyZodSchema = z.ZodTypeAny

/**
 * Infer the TypeScript type from a Zod schema
 */
export type InferSchema<T extends AnyZodSchema> = z.infer<T>

/**
 * Field types supported by GenUI
 */
export type FieldType =
    | 'text'
    | 'email'
    | 'password'
    | 'number'
    | 'textarea'
    | 'select'
    | 'multiselect'
    | 'checkbox'
    | 'switch'
    | 'radio'
    | 'date'
    | 'datetime'
    | 'time'
    | 'file'
    | 'image'
    | 'color'
    | 'range'
    | 'hidden'
    | 'custom'

// ============================================================================
// Responsive Types
// ============================================================================

/**
 * Breakpoint keys for responsive values
 */
export type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/**
 * Responsive value that can be a single value or breakpoint-specific
 */
export type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>

/**
 * Spacing scale tokens
 */
export type SpacingToken = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'

/**
 * Size scale tokens
 */
export type SizeToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | 'auto'

// ============================================================================
// Intent Types
// ============================================================================

/**
 * Visual intent for actions and states
 */
export type Intent = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'

/**
 * Interaction state
 */
export type InteractionState = 'idle' | 'hover' | 'focus' | 'active' | 'disabled'

// ============================================================================
// Async State Types
// ============================================================================

/**
 * Async operation state
 */
export type AsyncState = 'idle' | 'loading' | 'success' | 'error'

/**
 * Generic async result wrapper
 */
export interface AsyncResult<T, E = Error> {
    state: AsyncState
    data?: T
    error?: E
    isLoading: boolean
    isSuccess: boolean
    isError: boolean
    isEmpty: boolean
}

/**
 * Query-like state (compatible with TanStack Query)
 */
export interface QueryState<T, E = Error> {
    data?: T
    error?: E | null
    isLoading: boolean
    isPending: boolean
    isSuccess: boolean
    isError: boolean
    isFetching: boolean
    status: 'pending' | 'error' | 'success'
}

// ============================================================================
// Render Types
// ============================================================================

/**
 * Render function type for custom rendering
 */
export type RenderFunction<T, P = object> = (value: T, props: P) => React.ReactNode

/**
 * Slot render props pattern
 */
export interface SlotProps<T = unknown> {
    children?: React.ReactNode | ((props: T) => React.ReactNode)
}

/**
 * Component with render prop support
 */
export type RenderProp<T> = React.ReactNode | ((props: T) => React.ReactNode)

// ============================================================================
// Data Types
// ============================================================================

/**
 * Generic record type for data items
 */
export type DataRecord = Record<string, unknown>

/**
 * Item with required ID
 */
export interface Identifiable {
    id: string | number
}

/**
 * Sortable item
 */
export interface Sortable {
    order?: number
}

/**
 * Timestamped item
 */
export interface Timestamped {
    createdAt?: string | Date
    updatedAt?: string | Date
}

// ============================================================================
// Selection Types
// ============================================================================

/**
 * Selection mode
 */
export type SelectionMode = 'none' | 'single' | 'multiple'

/**
 * Selection state
 */
export interface SelectionState<T = string | number> {
    selected: Set<T>
    isSelected: (id: T) => boolean
    select: (id: T) => void
    deselect: (id: T) => void
    toggle: (id: T) => void
    selectAll: () => void
    deselectAll: () => void
    selectRange: (from: T, to: T) => void
}

// ============================================================================
// Pagination Types
// ============================================================================

/**
 * Pagination state
 */
export interface PaginationState {
    page: number
    pageSize: number
    total: number
    totalPages: number
}

/**
 * Pagination controls
 */
export interface PaginationControls extends PaginationState {
    setPage: (page: number) => void
    setPageSize: (size: number) => void
    nextPage: () => void
    prevPage: () => void
    firstPage: () => void
    lastPage: () => void
    canNextPage: boolean
    canPrevPage: boolean
}

// ============================================================================
// Sort Types
// ============================================================================

/**
 * Sort direction
 */
export type SortDirection = 'asc' | 'desc'

/**
 * Sort state for a single column
 */
export interface SortState<T extends string = string> {
    column: T
    direction: SortDirection
}

/**
 * Multi-column sort state
 */
export type MultiSortState<T extends string = string> = SortState<T>[]

// ============================================================================
// Filter Types
// ============================================================================

/**
 * Filter operator
 */
export type FilterOperator =
    | 'equals'
    | 'notEquals'
    | 'contains'
    | 'notContains'
    | 'startsWith'
    | 'endsWith'
    | 'gt'
    | 'gte'
    | 'lt'
    | 'lte'
    | 'between'
    | 'in'
    | 'notIn'
    | 'isEmpty'
    | 'isNotEmpty'

/**
 * Single filter condition
 */
export interface FilterCondition<T extends string = string> {
    field: T
    operator: FilterOperator
    value: unknown
}

/**
 * Filter group with logical operator
 */
export interface FilterGroup<T extends string = string> {
    logic: 'and' | 'or'
    conditions: (FilterCondition<T> | FilterGroup<T>)[]
}

// ============================================================================
// Accessibility Types
// ============================================================================

/**
 * ARIA live region politeness
 */
export type AriaLive = 'off' | 'polite' | 'assertive'

/**
 * Focus management options
 */
export interface FocusOptions {
    autoFocus?: boolean
    restoreFocus?: boolean
    trapFocus?: boolean
    initialFocusRef?: React.RefObject<HTMLElement>
}

// ============================================================================
// Motion Types
// ============================================================================

/**
 * Motion preference
 */
export type MotionPreference = 'full' | 'reduced' | 'none'

/**
 * Motion duration tokens
 */
export type MotionDuration = 'instant' | 'fast' | 'normal' | 'slow' | 'slower'

/**
 * Motion easing tokens
 */
export type MotionEasing = 'linear' | 'ease' | 'easeIn' | 'easeOut' | 'easeInOut' | 'spring'

// ============================================================================
// Layout Types
// ============================================================================

/**
 * Layout direction
 */
export type LayoutDirection = 'horizontal' | 'vertical'

/**
 * Alignment options
 */
export type Alignment = 'start' | 'center' | 'end' | 'stretch' | 'baseline'

/**
 * Justify options
 */
export type Justify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'

// ============================================================================
// Utility Types
// ============================================================================

/**
 * Make specific keys required
 */
export type RequireKeys<T, K extends keyof T> = T & Required<Pick<T, K>>

/**
 * Make specific keys optional
 */
export type OptionalKeys<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

/**
 * Deep partial type
 */
export type DeepPartial<T> = T extends object
    ? { [P in keyof T]?: DeepPartial<T[P]> }
    : T

/**
 * Extract keys of a specific type
 */
export type KeysOfType<T, V> = {
    [K in keyof T]: T[K] extends V ? K : never
}[keyof T]

/**
 * Polymorphic component props
 */
export type PolymorphicProps<E extends React.ElementType, P = object> = P &
    Omit<React.ComponentPropsWithoutRef<E>, keyof P> & {
        as?: E
    }

/**
 * Forward ref component type
 */
export type ForwardRefComponent<E extends React.ElementType, P = object> = React.ForwardRefExoticComponent<
    PolymorphicProps<E, P> & React.RefAttributes<React.ElementRef<E>>
>
