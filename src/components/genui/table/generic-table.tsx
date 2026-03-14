/**
 * GenUI GenericTable
 * 
 * Headless data table with sorting, filtering, pagination, and selection.
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    ChevronDown,
    ChevronUp,
} from 'lucide-react'
import type { GenericTableProps, ColumnDef, CellContext } from './types'
import type { FilterCondition, Identifiable, SortDirection } from '../core/types'

// ============================================================================
// Utility Functions
// ============================================================================

function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
    const keys = path.split('.')
    let value: unknown = obj
    for (const key of keys) {
        if (value && typeof value === 'object') {
            value = (value as Record<string, unknown>)[key]
        } else {
            return undefined
        }
    }
    return value
}

function getCellValue<T>(row: T, column: ColumnDef<T>): unknown {
    if (column.accessorFn) {
        return column.accessorFn(row)
    }
    if (column.accessorKey) {
        return getNestedValue(row as Record<string, unknown>, column.accessorKey as string)
    }
    return undefined
}

function defaultSort<T>(a: T, b: T, column: ColumnDef<T>, direction: SortDirection): number {
    const aValue = getCellValue(a, column)
    const bValue = getCellValue(b, column)

    if (aValue === bValue) return 0
    if (aValue === null || aValue === undefined) return 1
    if (bValue === null || bValue === undefined) return -1

    let comparison = 0
    if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue)
    } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue
    } else if (aValue instanceof Date && bValue instanceof Date) {
        comparison = aValue.getTime() - bValue.getTime()
    } else {
        comparison = String(aValue).localeCompare(String(bValue))
    }

    return direction === 'desc' ? -comparison : comparison
}

function toComparable(value: unknown): unknown {
    if (value instanceof Date) return value.getTime()
    if (typeof value === 'string') {
        const ts = Date.parse(value)
        if (!Number.isNaN(ts) && /^\d{4}-\d{2}-\d{2}/.test(value)) {
            return ts
        }
        return value.toLowerCase()
    }
    return value
}

function applyFilterCondition<T extends Identifiable>(row: T, filter: FilterCondition): boolean {
    const fieldValue = getNestedValue(row as Record<string, unknown>, filter.field)
    const comparableField = toComparable(fieldValue)
    const comparableFilter = toComparable(filter.value)

    switch (filter.operator) {
        case 'equals':
            return comparableField === comparableFilter
        case 'notEquals':
            return comparableField !== comparableFilter
        case 'contains':
            return String(fieldValue ?? '').toLowerCase().includes(String(filter.value ?? '').toLowerCase())
        case 'notContains':
            return !String(fieldValue ?? '').toLowerCase().includes(String(filter.value ?? '').toLowerCase())
        case 'startsWith':
            return String(fieldValue ?? '').toLowerCase().startsWith(String(filter.value ?? '').toLowerCase())
        case 'endsWith':
            return String(fieldValue ?? '').toLowerCase().endsWith(String(filter.value ?? '').toLowerCase())
        case 'gt':
            return Number(comparableField) > Number(comparableFilter)
        case 'gte':
            return Number(comparableField) >= Number(comparableFilter)
        case 'lt':
            return Number(comparableField) < Number(comparableFilter)
        case 'lte':
            return Number(comparableField) <= Number(comparableFilter)
        case 'between': {
            const values = Array.isArray(filter.value) ? filter.value : []
            if (values.length !== 2) return true
            const [min, max] = values
            const comparableMin = Number(toComparable(min))
            const comparableMax = Number(toComparable(max))
            const valueNum = Number(comparableField)
            return valueNum >= comparableMin && valueNum <= comparableMax
        }
        case 'in': {
            const values = Array.isArray(filter.value) ? filter.value : []
            return values.some((value) => comparableField === toComparable(value))
        }
        case 'notIn': {
            const values = Array.isArray(filter.value) ? filter.value : []
            return !values.some((value) => comparableField === toComparable(value))
        }
        case 'isEmpty':
            return fieldValue === null || fieldValue === undefined || String(fieldValue) === ''
        case 'isNotEmpty':
            return !(fieldValue === null || fieldValue === undefined || String(fieldValue) === '')
        default:
            return true
    }
}

// ============================================================================
// Table Header Cell
// ============================================================================

interface TableHeaderCellProps<T> {
    column: ColumnDef<T>
    sortable: boolean
    currentSort: { column: string; direction: SortDirection } | null
    onSort: (columnId: string) => void
}

function TableHeaderCell<T>({
    column,
    sortable,
    currentSort,
    onSort,
}: TableHeaderCellProps<T>) {
    const isSorted = !!(currentSort && currentSort.column === column.id)
    const sortDirection = isSorted ? currentSort?.direction : null

    const headerContent = typeof column.header === 'function'
        ? column.header()
        : column.header

    const canSort = sortable && column.sortable !== false

    return (
        <TableHead
            className={cn(
                column.align === 'center' && 'text-center',
                column.align === 'right' && 'text-right',
                column.headerClassName
            )}
            style={{
                width: column.width,
                minWidth: column.minWidth,
                maxWidth: column.maxWidth,
            }}
        >
            {canSort ? (
                <Button
                    variant="ghost"
                    size="sm"
                    className="-ml-3 h-8 data-[state=open]:bg-accent"
                    onClick={() => onSort(column.id)}
                >
                    {headerContent}
                    {sortDirection === 'asc' ? (
                        <ArrowUp className="ml-2 size-4" />
                    ) : sortDirection === 'desc' ? (
                        <ArrowDown className="ml-2 size-4" />
                    ) : (
                        <ArrowUpDown className="ml-2 size-4 opacity-50" />
                    )}
                </Button>
            ) : (
                headerContent
            )}
        </TableHead>
    )
}

// ============================================================================
// Table Data Cell
// ============================================================================

interface TableDataCellProps<T> {
    row: T
    rowIndex: number
    column: ColumnDef<T>
}

function TableDataCell<T>({ row, rowIndex, column }: TableDataCellProps<T>) {
    const value = getCellValue(row, column)

    const cellContext: CellContext<T> = {
        value,
        row,
        rowIndex,
        column,
    }

    const content = column.cell
        ? column.cell(cellContext)
        : value !== null && value !== undefined
            ? String(value)
            : null

    return (
        <TableCell
            className={cn(
                column.align === 'center' && 'text-center',
                column.align === 'right' && 'text-right',
                column.cellClassName
            )}
        >
            {content}
        </TableCell>
    )
}

// ============================================================================
// Pagination Component
// ============================================================================

interface PaginationProps {
    page: number
    pageSize: number
    total: number
    pageSizeOptions: number[]
    onPageChange: (page: number) => void
    onPageSizeChange: (size: number) => void
}

function Pagination({
    page,
    pageSize,
    total,
    pageSizeOptions,
    onPageChange,
    onPageSizeChange,
}: PaginationProps) {
    const totalPages = Math.ceil(total / pageSize)
    const canPrev = page > 1
    const canNext = page < totalPages

    const start = (page - 1) * pageSize + 1
    const end = Math.min(page * pageSize, total)

    return (
        <div className="flex items-center justify-between px-2 py-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Rows per page:</span>
                <Select
                    value={pageSize.toString()}
                    onValueChange={(value) => onPageSizeChange(Number(value))}
                >
                    <SelectTrigger className="h-8 w-[70px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {pageSizeOptions.map((size) => (
                            <SelectItem key={size} value={size.toString()}>
                                {size}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                    {start}-{end} of {total}
                </span>

                <div className="flex items-center gap-1">
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() => onPageChange(1)}
                        disabled={!canPrev}
                    >
                        <ChevronsLeft className="size-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() => onPageChange(page - 1)}
                        disabled={!canPrev}
                    >
                        <ChevronLeft className="size-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() => onPageChange(page + 1)}
                        disabled={!canNext}
                    >
                        <ChevronRight className="size-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        onClick={() => onPageChange(totalPages)}
                        disabled={!canNext}
                    >
                        <ChevronsRight className="size-4" />
                    </Button>
                </div>
            </div>
        </div>
    )
}

// ============================================================================
// Loading Skeleton
// ============================================================================

function TableLoadingSkeleton({ columns, rows = 5 }: { columns: number; rows?: number }) {
    return (
        <>
            {Array.from({ length: rows }).map((_, i) => (
                <TableRow key={i}>
                    {Array.from({ length: columns }).map((_, j) => (
                        <TableCell key={j}>
                            <Skeleton className="h-4 w-full" />
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </>
    )
}

// ============================================================================
// Empty State
// ============================================================================

function TableEmptyState({ colSpan }: { colSpan: number }) {
    return (
        <TableRow>
            <TableCell colSpan={colSpan} className="h-24 text-center">
                No results.
            </TableCell>
        </TableRow>
    )
}

// ============================================================================
// GenericTable Component
// ============================================================================

/**
 * GenericTable
 * 
 * A headless data table with sorting, filtering, pagination, and selection.
 * 
 * @example
 * ```tsx
 * <GenericTable
 *   data={users}
 *   columns={[
 *     { id: 'name', header: 'Name', accessorKey: 'name', sortable: true },
 *     { id: 'email', header: 'Email', accessorKey: 'email' },
 *     { id: 'role', header: 'Role', accessorKey: 'role', cell: ({ value }) => <Badge>{value}</Badge> },
 *   ]}
 *   selectable="multiple"
 *   sortable
 *   paginated
 * />
 * ```
 */
export function GenericTable<T extends Identifiable>({
    data,
    columns,
    selectable = 'none',
    selected: controlledSelected,
    onSelectionChange,
    onRowClick,
    sortable = false,
    sort: controlledSort,
    onSortChange,
    filterable = false,
    filters: controlledFilters,
    paginated = false,
    pagination: controlledPagination,
    onPaginationChange,
    pageSizeOptions = [10, 20, 50, 100],
    expandable = false,
    expanded: controlledExpanded,
    onExpandedChange,
    renderExpandedRow,
    stickyHeader = false,
    striped = false,
    hoverable = true,
    compact = false,
    bordered = false,
    isLoading = false,
    renderLoading,
    renderEmpty,
    className,
    tableClassName,
    headerClassName,
    bodyClassName,
    rowClassName,
    caption,
    'aria-label': ariaLabel,
}: GenericTableProps<T>) {
    // Internal state
    const [internalSort, setInternalSort] = React.useState<{ column: string; direction: SortDirection } | null>(null)
    const [internalSelected, setInternalSelected] = React.useState<Set<string | number>>(new Set())
    const [internalExpanded, setInternalExpanded] = React.useState<Set<string | number>>(new Set())
    const [internalPagination, setInternalPagination] = React.useState({
        page: 1,
        pageSize: pageSizeOptions[0],
        total: data.length,
        totalPages: Math.ceil(data.length / pageSizeOptions[0]),
    })

    // Use controlled or internal state
    const sort = controlledSort !== undefined ? controlledSort : internalSort
    const filters = controlledFilters ?? []
    const selected = controlledSelected ?? internalSelected
    const expanded = controlledExpanded ?? internalExpanded
    const pagination = controlledPagination ?? internalPagination

    // Visible columns with IDs
    const visibleColumns = React.useMemo(() => 
        columns
            .filter((col) => !col.hidden)
            .map((col) => ({
                ...col,
                id: col.id || (typeof col.accessorKey === 'string' ? col.accessorKey : Math.random().toString(36).substr(2, 9))
            })),
    [columns])

    // Handle sort
    const handleSort = (columnId: string) => {
        const newSort = sort?.column === columnId
            ? sort.direction === 'asc'
                ? { column: columnId, direction: 'desc' as SortDirection }
                : null
            : { column: columnId, direction: 'asc' as SortDirection }

        if (onSortChange) {
            onSortChange(newSort)
        } else {
            setInternalSort(newSort)
        }
    }

    // Handle selection
    const handleSelectAll = () => {
        const allIds = data.map((row) => row.id)
        const allSelected = allIds.every((id) => selected.has(id))

        const newSelected = allSelected ? new Set<string | number>() : new Set(allIds)

        if (onSelectionChange) {
            onSelectionChange(newSelected)
        } else {
            setInternalSelected(newSelected)
        }
    }

    const handleSelectRow = (id: string | number) => {
        const newSelected = new Set(selected)
        if (newSelected.has(id)) {
            newSelected.delete(id)
        } else {
            if (selectable === 'single') {
                newSelected.clear()
            }
            newSelected.add(id)
        }

        if (onSelectionChange) {
            onSelectionChange(newSelected)
        } else {
            setInternalSelected(newSelected)
        }
    }

    // Handle expansion
    const handleToggleExpand = (id: string | number) => {
        const newExpanded = new Set(expanded)
        if (newExpanded.has(id)) {
            newExpanded.delete(id)
        } else {
            newExpanded.add(id)
        }

        if (onExpandedChange) {
            onExpandedChange(newExpanded)
        } else {
            setInternalExpanded(newExpanded)
        }
    }

    // Handle pagination
    const handlePageChange = (page: number) => {
        const newPagination = { ...pagination, page }
        if (onPaginationChange) {
            onPaginationChange(newPagination)
        } else {
            setInternalPagination(newPagination)
        }
    }

    const handlePageSizeChange = (pageSize: number) => {
        const newPagination = {
            ...pagination,
            pageSize,
            page: 1,
            totalPages: Math.ceil(data.length / pageSize),
        }
        if (onPaginationChange) {
            onPaginationChange(newPagination)
        } else {
            setInternalPagination(newPagination)
        }
    }

    // Process data
    let processedData = [...data]

    // Filter
    if (filterable && filters.length > 0) {
        processedData = processedData.filter((row) => filters.every((filter) => applyFilterCondition(row, filter)))
    }

    const filteredTotal = processedData.length

    // Sort
    if (sort) {
        const column = columns.find((col) => col.id === sort.column)
        if (column) {
            processedData.sort((a, b) => {
                if (column.sortFn) {
                    return column.sortFn(a, b, sort.direction)
                }
                return defaultSort(a, b, column, sort.direction)
            })
        }
    }

    // Paginate
    if (paginated) {
        const start = (pagination.page - 1) * pagination.pageSize
        const end = start + pagination.pageSize
        processedData = processedData.slice(start, end)
    }

    // Calculate column count
    const columnCount = visibleColumns.length +
        (selectable !== 'none' ? 1 : 0) +
        (expandable ? 1 : 0)

    // Check if all visible rows are selected
    const allSelected = processedData.length > 0 &&
        processedData.every((row) => selected.has(row.id))
    const someSelected = processedData.some((row) => selected.has(row.id))

    return (
        <div className={cn('w-full', className)}>
            <div className={cn('rounded-md', bordered && 'border')}>
                <Table className={tableClassName}>
                    {caption && <caption className="sr-only">{caption}</caption>}

                    <TableHeader className={cn(stickyHeader && 'sticky top-0 bg-background z-10', headerClassName)}>
                        <TableRow>
                            {/* Selection column */}
                            {selectable !== 'none' && (
                                <TableHead className="w-[40px]">
                                    {selectable === 'multiple' && (
                                        <Checkbox
                                            checked={allSelected ? true : someSelected ? 'indeterminate' : false}
                                            onCheckedChange={handleSelectAll}
                                            aria-label="Select all"
                                        />
                                    )}
                                </TableHead>
                            )}

                            {/* Expand column */}
                            {expandable && (
                                <TableHead className="w-[40px]" />
                            )}

                            {/* Data columns */}
                            {visibleColumns.map((column) => (
                                <TableHeaderCell
                                    key={column.id}
                                    column={column}
                                    sortable={sortable}
                                    currentSort={sort}
                                    onSort={handleSort}
                                />
                            ))}
                        </TableRow>
                    </TableHeader>

                    <TableBody className={bodyClassName}>
                        {isLoading ? (
                            renderLoading ?? <TableLoadingSkeleton columns={columnCount} />
                        ) : processedData.length === 0 ? (
                            renderEmpty ?? <TableEmptyState colSpan={columnCount} />
                        ) : (
                            processedData.map((row, rowIndex) => {
                                const isSelected = selected.has(row.id)
                                const isExpanded = expanded.has(row.id)

                                const rowClass = typeof rowClassName === 'function'
                                    ? rowClassName(row, rowIndex)
                                    : rowClassName

                                return (
                                    <React.Fragment key={row.id}>
                                        <TableRow
                                            data-state={isSelected ? 'selected' : undefined}
                                            className={cn(
                                                striped && rowIndex % 2 === 1 && 'bg-muted/50',
                                                hoverable && 'hover:bg-muted/50',
                                                compact && '[&>td]:py-1',
                                                onRowClick && 'cursor-pointer',
                                                rowClass
                                            )}
                                            onClick={() => onRowClick?.(row)}
                                        >
                                            {/* Selection cell */}
                                            {selectable !== 'none' && (
                                                <TableCell onClick={(e) => e.stopPropagation()}>
                                                    <Checkbox
                                                        checked={isSelected}
                                                        onCheckedChange={() => handleSelectRow(row.id)}
                                                        aria-label={`Select row ${rowIndex + 1}`}
                                                    />
                                                </TableCell>
                                            )}

                                            {/* Expand cell */}
                                            {expandable && (
                                                <TableCell onClick={(e) => e.stopPropagation()}>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="size-8"
                                                        onClick={() => handleToggleExpand(row.id)}
                                                        aria-label={isExpanded ? 'Collapse row' : 'Expand row'}
                                                    >
                                                        {isExpanded ? (
                                                            <ChevronUp className="size-4" />
                                                        ) : (
                                                            <ChevronDown className="size-4" />
                                                        )}
                                                    </Button>
                                                </TableCell>
                                            )}

                                            {/* Data cells */}
                                            {visibleColumns.map((column) => (
                                                <TableDataCell
                                                    key={column.id}
                                                    row={row}
                                                    rowIndex={rowIndex}
                                                    column={column}
                                                />
                                            ))}
                                        </TableRow>

                                        {/* Expanded content */}
                                        {expandable && isExpanded && renderExpandedRow && (
                                            <TableRow>
                                                <TableCell colSpan={columnCount} className="bg-muted/30">
                                                    {typeof renderExpandedRow === 'function'
                                                        ? renderExpandedRow({ row })
                                                        : renderExpandedRow}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </React.Fragment>
                                )
                            })
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination */}
            {paginated && !isLoading && filteredTotal > 0 && (
                <Pagination
                    page={pagination.page}
                    pageSize={pagination.pageSize}
                    total={filteredTotal}
                    pageSizeOptions={pageSizeOptions}
                    onPageChange={handlePageChange}
                    onPageSizeChange={handlePageSizeChange}
                />
            )}
        </div>
    )
}

// ============================================================================
// Exports
// ============================================================================

export type { GenericTableProps, ColumnDef, CellContext }
