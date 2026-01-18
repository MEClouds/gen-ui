/**
 * GenUI GenericGrid
 * 
 * Intent-based layout grid that replaces CSS decisions with layout intent.
 * Responsive, accessible, and renderer-agnostic.
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { useResponsiveValue } from '../core/hooks'
import type { GenericGridProps, GridItemProps } from './types'
import type { SpacingToken } from '../core/types'

// ============================================================================
// Spacing Map
// ============================================================================

const gapMap: Record<SpacingToken, string> = {
    none: 'gap-0',
    xs: 'gap-1',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
    '2xl': 'gap-10',
    '3xl': 'gap-12',
}

const rowGapMap: Record<SpacingToken, string> = {
    none: 'gap-y-0',
    xs: 'gap-y-1',
    sm: 'gap-y-2',
    md: 'gap-y-4',
    lg: 'gap-y-6',
    xl: 'gap-y-8',
    '2xl': 'gap-y-10',
    '3xl': 'gap-y-12',
}

const colGapMap: Record<SpacingToken, string> = {
    none: 'gap-x-0',
    xs: 'gap-x-1',
    sm: 'gap-x-2',
    md: 'gap-x-4',
    lg: 'gap-x-6',
    xl: 'gap-x-8',
    '2xl': 'gap-x-10',
    '3xl': 'gap-x-12',
}

// ============================================================================
// Column Map
// ============================================================================

const columnMap: Record<number, string> = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
    6: 'grid-cols-6',
    7: 'grid-cols-7',
    8: 'grid-cols-8',
    9: 'grid-cols-9',
    10: 'grid-cols-10',
    11: 'grid-cols-11',
    12: 'grid-cols-12',
}

// ============================================================================
// Alignment Maps
// ============================================================================

const alignMap = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
    baseline: 'items-baseline',
}

const justifyMap = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
}

const flowMap = {
    row: 'grid-flow-row',
    column: 'grid-flow-col',
    dense: 'grid-flow-dense',
    'row-dense': 'grid-flow-row-dense',
    'column-dense': 'grid-flow-col-dense',
}

// ============================================================================
// GenericGrid Component
// ============================================================================

/**
 * GenericGrid
 * 
 * A layout grid that uses intent-based configuration instead of raw CSS.
 * 
 * @example
 * ```tsx
 * <GenericGrid columns={{ base: 1, md: 2, lg: 4 }} gap="md">
 *   <Card />
 *   <Card />
 *   <Card />
 *   <Card />
 * </GenericGrid>
 * ```
 */
export function GenericGrid({
    columns = 1,
    gap = 'md',
    rowGap,
    columnGap,
    align,
    justify,
    autoFit = false,
    minColumnWidth = '250px',
    maxColumnWidth = '1fr',
    flow,
    className,
    children,
    as: Component = 'div',
}: GenericGridProps) {
    // Resolve responsive values
    const resolvedColumns = useResponsiveValue(columns, 1)
    const resolvedGap = useResponsiveValue(gap, 'md')
    const resolvedRowGap = useResponsiveValue(rowGap ?? gap, 'md')
    const resolvedColGap = useResponsiveValue(columnGap ?? gap, 'md')

    // Build style for auto-fit
    const autoFitStyle = autoFit
        ? {
            gridTemplateColumns: `repeat(auto-fit, minmax(${minColumnWidth}, ${maxColumnWidth}))`,
        }
        : undefined

    return (
        <Component
            className={cn(
                'grid',
                // Columns (only if not auto-fit)
                !autoFit && columnMap[resolvedColumns],
                // Gap
                rowGap || columnGap
                    ? cn(rowGapMap[resolvedRowGap], colGapMap[resolvedColGap])
                    : gapMap[resolvedGap],
                // Alignment
                align && alignMap[align],
                justify && justifyMap[justify],
                // Flow
                flow && flowMap[flow],
                className
            )}
            style={autoFitStyle}
        >
            {children}
        </Component>
    )
}

// ============================================================================
// GridItem Component
// ============================================================================

const colSpanMap: Record<number, string> = {
    1: 'col-span-1',
    2: 'col-span-2',
    3: 'col-span-3',
    4: 'col-span-4',
    5: 'col-span-5',
    6: 'col-span-6',
    7: 'col-span-7',
    8: 'col-span-8',
    9: 'col-span-9',
    10: 'col-span-10',
    11: 'col-span-11',
    12: 'col-span-12',
}

const rowSpanMap: Record<number, string> = {
    1: 'row-span-1',
    2: 'row-span-2',
    3: 'row-span-3',
    4: 'row-span-4',
    5: 'row-span-5',
    6: 'row-span-6',
}

const selfAlignMap = {
    start: 'self-start',
    center: 'self-center',
    end: 'self-end',
    stretch: 'self-stretch',
    baseline: 'self-baseline',
}

const selfJustifyMap = {
    start: 'justify-self-start',
    center: 'justify-self-center',
    end: 'justify-self-end',
    between: 'justify-self-stretch',
    around: 'justify-self-stretch',
    evenly: 'justify-self-stretch',
}

/**
 * GridItem
 * 
 * A grid item with span and positioning controls.
 * 
 * @example
 * ```tsx
 * <GenericGrid columns={4}>
 *   <GridItem colSpan={2}>Wide item</GridItem>
 *   <GridItem>Normal item</GridItem>
 *   <GridItem>Normal item</GridItem>
 * </GenericGrid>
 * ```
 */
export function GridItem({
    colSpan,
    rowSpan,
    colStart,
    colEnd,
    rowStart,
    rowEnd,
    alignSelf,
    justifySelf,
    className,
    children,
    as: Component = 'div',
}: GridItemProps) {
    // Resolve responsive values
    const resolvedColSpan = useResponsiveValue(colSpan ?? 1, 1)
    const resolvedRowSpan = useResponsiveValue(rowSpan ?? 1, 1)
    const resolvedColStart = useResponsiveValue(colStart ?? 0, 0)
    const resolvedColEnd = useResponsiveValue(colEnd ?? 0, 0)
    const resolvedRowStart = useResponsiveValue(rowStart ?? 0, 0)
    const resolvedRowEnd = useResponsiveValue(rowEnd ?? 0, 0)

    // Build inline styles for start/end positions
    const style: React.CSSProperties = {}
    if (resolvedColStart > 0) style.gridColumnStart = resolvedColStart
    if (resolvedColEnd > 0) style.gridColumnEnd = resolvedColEnd
    if (resolvedRowStart > 0) style.gridRowStart = resolvedRowStart
    if (resolvedRowEnd > 0) style.gridRowEnd = resolvedRowEnd

    return (
        <Component
            className={cn(
                colSpan && colSpanMap[resolvedColSpan],
                rowSpan && rowSpanMap[resolvedRowSpan],
                alignSelf && selfAlignMap[alignSelf],
                justifySelf && selfJustifyMap[justifySelf],
                className
            )}
            style={Object.keys(style).length > 0 ? style : undefined}
        >
            {children}
        </Component>
    )
}

// ============================================================================
// Exports
// ============================================================================

export type { GenericGridProps, GridItemProps }
