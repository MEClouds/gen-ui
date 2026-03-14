/**
 * GenUI GenericList
 * 
 * Schema-aware list system with selection, virtualization, and accessibility.
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Checkbox } from '@/components/ui/checkbox'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useSelectionState, useKeyboardNavigation } from '../core/hooks'
import type { GenericListProps, ListSchema, ListFieldSchema } from './types'
import type { Identifiable, SpacingToken } from '../core/types'

// ============================================================================
// Gap Map
// ============================================================================

const gapMap: Record<SpacingToken, string> = {
    none: 'gap-0',
    xs: 'gap-0.5',
    sm: 'gap-1',
    md: 'gap-2',
    lg: 'gap-3',
    xl: 'gap-4',
    '2xl': 'gap-6',
    '3xl': 'gap-8',
}

// ============================================================================
// Field Resolver
// ============================================================================

function resolveField(
    field: string | ListFieldSchema | undefined
): ListFieldSchema | null {
    if (!field) return null
    if (typeof field === 'string') {
        return { key: field }
    }
    return field
}

function getFieldValue(item: Record<string, unknown>, key: string): unknown {
    const keys = key.split('.')
    let value: unknown = item
    for (const k of keys) {
        if (value && typeof value === 'object') {
            value = (value as Record<string, unknown>)[k]
        } else {
            return undefined
        }
    }
    return value
}

// ============================================================================
// Field Renderer
// ============================================================================

function renderFieldValue(
    value: unknown,
    field: ListFieldSchema,
    item: Record<string, unknown>
): React.ReactNode {
    if (field.render) {
        return field.render(value, item)
    }

    if (value === null || value === undefined) {
        return null
    }

    switch (field.type) {
        case 'boolean':
            return value ? 'Yes' : 'No'

        case 'date':
            if (value instanceof Date) {
                return value.toLocaleDateString()
            }
            if (typeof value === 'string') {
                return new Date(value).toLocaleDateString()
            }
            return String(value)

        case 'badge':
            return (
                <Badge variant="secondary">
                    {String(value)}
                </Badge>
            )

        case 'avatar':
            const src = typeof value === 'string' ? value : undefined
            const initials = field.label?.slice(0, 2) ?? '??'
            return (
                <Avatar className="size-10">
                    <AvatarImage src={src} />
                    <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
            )

        case 'number':
            return typeof value === 'number'
                ? value.toLocaleString()
                : String(value)

        case 'text':
        default:
            return String(value)
    }
}

// ============================================================================
// List Item Component
// ============================================================================

interface ListItemProps<T extends Identifiable> {
    item: T
    schema: ListSchema
    isSelected: boolean
    selectable: boolean
    onToggle: () => void
    onClick?: () => void
    variant: 'default' | 'card' | 'compact' | 'separated'
    className?: string
}

function ListItem<T extends Identifiable>({
    item,
    schema,
    isSelected,
    selectable,
    onToggle,
    onClick,
    variant,
    className,
}: ListItemProps<T>) {
    const itemData = item as unknown as Record<string, unknown>

    // Resolve fields
    const primaryField = resolveField(schema.primary)
    const secondaryField = resolveField(schema.secondary)
    const avatarField = resolveField(schema.avatar)
    const trailingField = resolveField(schema.trailing)
    const metaFields = schema.meta?.map(resolveField).filter(Boolean) as ListFieldSchema[] ?? []

    // Get values
    const primaryValue = primaryField ? getFieldValue(itemData, primaryField.key) : null
    const secondaryValue = secondaryField ? getFieldValue(itemData, secondaryField.key) : null
    const avatarValue = avatarField ? getFieldValue(itemData, avatarField.key) : null
    const trailingValue = trailingField ? getFieldValue(itemData, trailingField.key) : null

    const handleClick = () => {
        if (selectable) {
            onToggle()
        }
        onClick?.()
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleClick()
        }
    }

    return (
        <div
            role="listitem"
            tabIndex={0}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            aria-selected={isSelected}
            className={cn(
                'flex items-center gap-3 outline-none transition-colors',
                'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                variant === 'default' && 'px-3 py-2 rounded-md hover:bg-accent',
                variant === 'card' && 'p-4 rounded-lg border bg-card hover:bg-accent',
                variant === 'compact' && 'px-2 py-1.5 rounded hover:bg-accent',
                variant === 'separated' && 'px-3 py-3',
                isSelected && 'bg-accent',
                (selectable || onClick) && 'cursor-pointer',
                className
            )}
        >
            {/* Selection checkbox */}
            {!!selectable && (
                <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => onToggle()}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Select ${primaryValue}`}
                />
            )}

            {/* Avatar */}
            {avatarField && !!avatarValue && (
                <div className="shrink-0">
                    {renderFieldValue(avatarValue, { ...avatarField, type: 'avatar' }, itemData)}
                </div>
            )}

            {/* Content */}
            <div className="flex-1 min-w-0">
                {/* Primary */}
                {primaryField && !!primaryValue && (
                    <div className="font-medium truncate">
                        {renderFieldValue(primaryValue, primaryField, itemData)}
                    </div>
                )}

                {/* Secondary */}
                {secondaryField && !!secondaryValue && (
                    <div className="text-sm text-muted-foreground truncate">
                        {renderFieldValue(secondaryValue, secondaryField, itemData)}
                    </div>
                )}

                {/* Meta */}
                {metaFields.length > 0 && (
                    <div className="flex items-center gap-2 mt-1">
                        {metaFields.map((field) => {
                            const value = getFieldValue(itemData, field.key)
                            if (!value) return null
                            return (
                                <span
                                    key={field.key}
                                    className="text-xs text-muted-foreground"
                                >
                                    {renderFieldValue(value, field, itemData)}
                                </span>
                            )
                        })}
                    </div>
                )}
            </div>

            {/* Trailing */}
            {trailingField && !!trailingValue && (
                <div className="shrink-0 text-sm text-muted-foreground">
                    {renderFieldValue(trailingValue, trailingField, itemData)}
                </div>
            )}
        </div>
    )
}

// ============================================================================
// Loading Skeleton
// ============================================================================

function ListLoadingSkeleton({ count = 5 }: { count?: number }) {
    return (
        <div className="space-y-2">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-2">
                    <Skeleton className="size-10 rounded-full" />
                    <div className="flex-1 space-y-1.5">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-3 w-2/3" />
                    </div>
                </div>
            ))}
        </div>
    )
}

// ============================================================================
// Empty State
// ============================================================================

function ListEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">No items to display</p>
        </div>
    )
}

// ============================================================================
// GenericList Component
// ============================================================================

/**
 * GenericList
 * 
 * A schema-aware list with selection, virtualization, and accessibility.
 * 
 * @example
 * ```tsx
 * <GenericList
 *   data={users}
 *   schema={{
 *     primary: 'name',
 *     secondary: 'email',
 *     avatar: 'avatarUrl',
 *   }}
 *   selectable="multiple"
 *   onItemClick={(user) => navigate(`/users/${user.id}`)}
 * />
 * ```
 */
export function GenericList<T extends Identifiable>({
    data,
    schema,
    selectable = 'none',
    selected: controlledSelected,
    onSelectionChange,
    onItemClick,
    gap = 'sm',
    variant = 'default',
    dividers = false,
    renderItem,
    renderEmpty,
    renderLoading,
    isLoading = false,
    className,
    itemClassName,
    keyboardNavigation = true,
    'aria-label': ariaLabel,
}: GenericListProps<T>) {
    // Selection state
    const selection = useSelectionState<string | number>({
        mode: selectable,
        initialSelected: controlledSelected ? Array.from(controlledSelected) : [],
        allIds: data.map((item) => item.id),
        onSelectionChange: (selected) => onSelectionChange?.(new Set(selected)),
    })

    // Use controlled selection if provided
    const isSelected = (id: string | number) => {
        if (controlledSelected) {
            return controlledSelected.has(id)
        }
        return selection.isSelected(id)
    }

    const toggleSelection = (id: string | number) => {
        if (controlledSelected && onSelectionChange) {
            const next = new Set(controlledSelected)
            if (next.has(id)) {
                next.delete(id)
            } else {
                next.add(id)
            }
            onSelectionChange(next)
        } else {
            selection.toggle(id)
        }
    }

    // Keyboard navigation
    const [focusedIndex, setFocusedIndex] = React.useState(-1)

    const { onKeyDown } = useKeyboardNavigation({
        orientation: 'vertical',
        loop: true,
        onNavigate: (direction) => {
            if (!keyboardNavigation) return
            if (direction === 'next') {
                setFocusedIndex((i) => Math.min(i + 1, data.length - 1))
            } else if (direction === 'prev') {
                setFocusedIndex((i) => Math.max(i - 1, 0))
            } else if (direction === 'first') {
                setFocusedIndex(0)
            } else if (direction === 'last') {
                setFocusedIndex(data.length - 1)
            }
        },
        onSelect: () => {
            if (focusedIndex >= 0 && focusedIndex < data.length) {
                const item = data[focusedIndex]
                if (selectable !== 'none') {
                    toggleSelection(item.id)
                }
                onItemClick?.(item)
            }
        },
    })

    // Loading state
    if (isLoading) {
        return (
            <div className={className}>
                {renderLoading ?? <ListLoadingSkeleton />}
            </div>
        )
    }

    // Empty state
    if (data.length === 0) {
        return (
            <div className={className}>
                {renderEmpty ?? <ListEmptyState />}
            </div>
        )
    }

    return (
        <div
            role="list"
            aria-label={ariaLabel}
            onKeyDown={keyboardNavigation ? onKeyDown : undefined}
            className={cn(
                'flex flex-col',
                gapMap[gap],
                dividers && 'divide-y divide-border',
                className
            )}
        >
            {data.map((item, index) => {
                const itemIsSelected = isSelected(item.id)

                // Custom renderer
                if (renderItem) {
                    const content = typeof renderItem === 'function'
                        ? renderItem({ item, index, isSelected: itemIsSelected })
                        : renderItem

                    return (
                        <div key={item.id} role="listitem">
                            {content}
                        </div>
                    )
                }

                return (
                    <ListItem
                        key={item.id}
                        item={item}
                        schema={schema}
                        isSelected={itemIsSelected}
                        selectable={selectable !== 'none'}
                        onToggle={() => toggleSelection(item.id)}
                        onClick={onItemClick ? () => onItemClick(item) : undefined}
                        variant={variant}
                        className={itemClassName}
                    />
                )
            })}
        </div>
    )
}

// ============================================================================
// Exports
// ============================================================================

export type { GenericListProps, ListSchema, ListFieldSchema }
