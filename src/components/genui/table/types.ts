/**
 * GenUI Table Types
 * 
 * Type definitions for the GenericTable system.
 */

import type {
    Identifiable,
    SelectionMode,
    SortDirection,
    FilterCondition,
    PaginationState,
    RenderProp,
} from '../core/types'

// ============================================================================
// Column Definition
// ============================================================================

/**
 * Table column definition
 */
export interface ColumnDef<T> {
    /**
     * Unique column ID
     */
    id: string

    /**
     * Column header
     */
    header: string | (() => React.ReactNode)

    /**
     * Data accessor key or function
     */
    accessorKey?: keyof T | string

    /**
     * Custom accessor function
     */
    accessorFn?: (row: T) => unknown

    /**
     * Cell renderer
     */
    cell?: (props: CellContext<T>) => React.ReactNode

    /**
     * Footer renderer
     */
    footer?: string | (() => React.ReactNode)

    /**
     * Enable sorting
     */
    sortable?: boolean

    /**
     * Custom sort function
     */
    sortFn?: (a: T, b: T, direction: SortDirection) => number

    /**
     * Enable filtering
     */
    filterable?: boolean

    /**
     * Filter type
     */
    filterType?: 'text' | 'select' | 'number' | 'date' | 'boolean'

    /**
     * Filter options (for select type)
     */
    filterOptions?: { value: string; label: string }[]

    /**
     * Column width
     */
    width?: string | number

    /**
     * Minimum width
     */
    minWidth?: string | number

    /**
     * Maximum width
     */
    maxWidth?: string | number

    /**
     * Enable column resizing
     */
    resizable?: boolean

    /**
     * Enable column reordering
     */
    reorderable?: boolean

    /**
     * Pin column to left or right
     */
    pin?: 'left' | 'right'

    /**
     * Hide column
     */
    hidden?: boolean

    /**
     * Column alignment
     */
    align?: 'left' | 'center' | 'right'

    /**
     * Custom class name
     */
    className?: string

    /**
     * Header class name
     */
    headerClassName?: string

    /**
     * Cell class name
     */
    cellClassName?: string
}

/**
 * Cell context for custom renderers
 */
export interface CellContext<T> {
    /**
     * Cell value
     */
    value: unknown

    /**
     * Row data
     */
    row: T

    /**
     * Row index
     */
    rowIndex: number

    /**
     * Column definition
     */
    column: ColumnDef<T>
}

// ============================================================================
// Table Configuration
// ============================================================================

/**
 * GenericTable props
 */
export interface GenericTableProps<T extends Identifiable> {
    /**
     * Data rows
     */
    data: T[]

    /**
     * Column definitions
     */
    columns: ColumnDef<T>[]

    /**
     * Selection mode
     */
    selectable?: SelectionMode

    /**
     * Selected row IDs
     */
    selected?: Set<string | number>

    /**
     * Selection change handler
     */
    onSelectionChange?: (selected: Set<string | number>) => void

    /**
     * Row click handler
     */
    onRowClick?: (row: T) => void

    /**
     * Enable sorting
     */
    sortable?: boolean

    /**
     * Current sort state
     */
    sort?: { column: string; direction: SortDirection } | null

    /**
     * Sort change handler
     */
    onSortChange?: (sort: { column: string; direction: SortDirection } | null) => void

    /**
     * Enable filtering
     */
    filterable?: boolean

    /**
     * Current filters
     */
    filters?: FilterCondition[]

    /**
     * Filter change handler
     */
    onFiltersChange?: (filters: FilterCondition[]) => void

    /**
     * Enable pagination
     */
    paginated?: boolean

    /**
     * Pagination state
     */
    pagination?: PaginationState

    /**
     * Pagination change handler
     */
    onPaginationChange?: (pagination: PaginationState) => void

    /**
     * Page size options
     */
    pageSizeOptions?: number[]

    /**
     * Enable row expansion
     */
    expandable?: boolean

    /**
     * Expanded row IDs
     */
    expanded?: Set<string | number>

    /**
     * Expansion change handler
     */
    onExpandedChange?: (expanded: Set<string | number>) => void

    /**
     * Expanded row content renderer
     */
    renderExpandedRow?: RenderProp<{ row: T }>

    /**
     * Enable column resizing
     */
    resizable?: boolean

    /**
     * Enable column reordering
     */
    reorderable?: boolean

    /**
     * Column order
     */
    columnOrder?: string[]

    /**
     * Column order change handler
     */
    onColumnOrderChange?: (order: string[]) => void

    /**
     * Column visibility
     */
    columnVisibility?: Record<string, boolean>

    /**
     * Column visibility change handler
     */
    onColumnVisibilityChange?: (visibility: Record<string, boolean>) => void

    /**
     * Enable sticky header
     */
    stickyHeader?: boolean

    /**
     * Enable striped rows
     */
    striped?: boolean

    /**
     * Enable hover effect
     */
    hoverable?: boolean

    /**
     * Compact mode
     */
    compact?: boolean

    /**
     * Show borders
     */
    bordered?: boolean

    /**
     * Loading state
     */
    isLoading?: boolean

    /**
     * Custom loading renderer
     */
    renderLoading?: React.ReactNode

    /**
     * Custom empty renderer
     */
    renderEmpty?: React.ReactNode

    /**
     * Custom class name
     */
    className?: string

    /**
     * Table class name
     */
    tableClassName?: string

    /**
     * Header class name
     */
    headerClassName?: string

    /**
     * Body class name
     */
    bodyClassName?: string

    /**
     * Row class name or function
     */
    rowClassName?: string | ((row: T, index: number) => string)

    /**
     * Accessible caption
     */
    caption?: string

    /**
     * Accessible label
     */
    'aria-label'?: string
}

// ============================================================================
// Table State
// ============================================================================

/**
 * Internal table state
 */
export interface TableState {
    sort: { column: string; direction: SortDirection } | null
    filters: FilterCondition[]
    pagination: PaginationState
    selected: Set<string | number>
    expanded: Set<string | number>
    columnOrder: string[]
    columnVisibility: Record<string, boolean>
}
