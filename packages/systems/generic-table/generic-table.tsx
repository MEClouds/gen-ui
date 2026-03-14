/**
 * GenUI GenericTable
 * 
 * Headless data table with sorting, filtering, pagination, and selection.
 * Updated: 2026-01-18 for Next.js 16 cache bust.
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
import { useStableId } from '../core/hooks'
import type { GenericTableProps, ColumnDef, CellContext } from './types'
import type { Identifiable, SortDirection } from '../core/types'
import { applyFilterCondition, getNestedValue } from './filter-utils'

// ============================================================================
// Utility Functions
// ============================================================================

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

// ============================================================================

interface TableHeaderCellProps<T> {
    column: ColumnDef<T>
    sortable: boolean
    currentSort: { column: string; direction: SortDirection } | null
    onSort: (columnId: string) => void
}

const TableHeaderCell = React.memo(function TableHeaderCell<T>({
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
}) as <T>(props: TableHeaderCellProps<T>) => React.ReactElement

// ============================================================================
// Table Data Cell
// ============================================================================

interface TableDataCellProps<T> {
    row: T
    rowIndex: number
    column: ColumnDef<T>
}

const TableDataCell = React.memo(function TableDataCell<T>({ row, rowIndex, column }: TableDataCellProps<T>) {
    const value = getCellValue(row, column)

    const cellContext: CellContext<T> = React.useMemo(() => ({
        value,
        row,
        rowIndex,
        column,
    }), [value, row, rowIndex, column])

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
}) as <T>(props: TableDataCellProps<T>) => React.ReactElement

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

const Pagination = React.memo(function Pagination({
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
})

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
 */
export const GenericTable = React.forwardRef(function GenericTable<T extends Identifiable>(
    props: GenericTableProps<T>,
    ref: React.ForwardedRef<HTMLDivElement>
) {
    const {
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
    } = props

    const stableId = useStableId()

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
    const visibleColumns = React.useMemo<ColumnDef<T>[]>(() => 
        columns
            .filter((col) => !col.hidden)
            .map((col, index) => ({
                ...col,
                id: col.id || (typeof col.accessorKey === 'string' ? col.accessorKey : `${stableId}-col-${index}`)
            })),
    [columns, stableId])

    // Memoized handlers
    const handleSort = React.useCallback((columnId: string) => {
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
    }, [sort, onSortChange])

    const handleSelectAll = React.useCallback(() => {
        const allIds = data.map((row) => row.id)
        const allSelected = allIds.every((id) => selected.has(id))

        const newSelected = allSelected ? new Set<string | number>() : new Set(allIds)

        if (onSelectionChange) {
            onSelectionChange(newSelected)
        } else {
            setInternalSelected(newSelected)
        }
    }, [data, selected, onSelectionChange])

    const handleSelectRow = React.useCallback((id: string | number) => {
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
    }, [selected, selectable, onSelectionChange])

    const handleToggleExpand = React.useCallback((id: string | number) => {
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
    }, [expanded, onExpandedChange])

    const handlePageChange = React.useCallback((page: number) => {
        const newPagination = { ...pagination, page }
        if (onPaginationChange) {
            onPaginationChange(newPagination)
        } else {
            setInternalPagination(newPagination)
        }
    }, [pagination, onPaginationChange])

    const handlePageSizeChange = React.useCallback((pageSize: number) => {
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
    }, [pagination, onPaginationChange])

    // Process data
    const { processedData, filteredTotal } = React.useMemo(() => {
        let result = [...data]

        // Filter
        if (filterable && filters.length > 0) {
            result = result.filter((row) => filters.every((filter) => applyFilterCondition(row, filter)))
        }

        // Sort
        if (sort) {
            const column = columns.find((col) => col.id === sort.column)
            if (column) {
                result.sort((a, b) => {
                    if (column.sortFn) {
                        return column.sortFn(a, b, sort.direction)
                    }
                    return defaultSort(a, b, column, sort.direction)
                })
            }
        }

        const total = result.length

        // Paginate
        if (paginated) {
            const start = (pagination.page - 1) * pagination.pageSize
            const end = start + pagination.pageSize
            result = result.slice(start, end)
        }

        return { processedData: result, filteredTotal: total }
    }, [data, sort, columns, paginated, pagination.page, pagination.pageSize, filterable, filters])

    React.useEffect(() => {
        if (!paginated) return
        const totalPages = Math.max(1, Math.ceil(filteredTotal / pagination.pageSize))
        if (pagination.page > totalPages) {
            const newPagination = { ...pagination, page: totalPages, total: filteredTotal, totalPages }
            if (onPaginationChange) {
                onPaginationChange(newPagination)
            } else {
                setInternalPagination(newPagination)
            }
        }
    }, [paginated, filteredTotal, pagination, onPaginationChange])

    // Calculate column count
    const columnCount = React.useMemo(() => 
        visibleColumns.length +
        (selectable !== 'none' ? 1 : 0) +
        (expandable ? 1 : 0),
    [visibleColumns.length, selectable, expandable])

    // Check if all visible rows are selected
    const { allSelected, someSelected } = React.useMemo(() => ({
        allSelected: processedData.length > 0 && processedData.every((row) => selected.has(row.id)),
        someSelected: processedData.some((row) => selected.has(row.id))
    }), [processedData, selected])

    return (
        <div ref={ref} className={cn('w-full', className)}>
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
                                            aria-label="Select all rows"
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
}) as <T extends Identifiable>(
    props: GenericTableProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }
) => React.ReactElement

export type { GenericTableProps, ColumnDef, CellContext }
