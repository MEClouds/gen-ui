/**
 * GenUI Grid Types
 * 
 * Type definitions for the GenericGrid system.
 */

import type { ResponsiveValue, SpacingToken, Alignment, Justify } from '../core/types'

// ============================================================================
// Grid Configuration
// ============================================================================

/**
 * GenericGrid props
 */
export interface GenericGridProps {
    /**
     * Number of columns
     */
    columns?: ResponsiveValue<number>

    /**
     * Gap between items
     */
    gap?: ResponsiveValue<SpacingToken>

    /**
     * Row gap (overrides gap for rows)
     */
    rowGap?: ResponsiveValue<SpacingToken>

    /**
     * Column gap (overrides gap for columns)
     */
    columnGap?: ResponsiveValue<SpacingToken>

    /**
     * Align items vertically
     */
    align?: Alignment

    /**
     * Justify items horizontally
     */
    justify?: Justify

    /**
     * Auto-fit columns to container
     */
    autoFit?: boolean

    /**
     * Minimum column width for auto-fit
     */
    minColumnWidth?: string

    /**
     * Maximum column width for auto-fit
     */
    maxColumnWidth?: string

    /**
     * Flow direction
     */
    flow?: 'row' | 'column' | 'dense' | 'row-dense' | 'column-dense'

    /**
     * Custom class name
     */
    className?: string

    /**
     * Children
     */
    children: React.ReactNode

    /**
     * Render as different element
     */
    as?: React.ElementType
    
    // Allow style prop
    style?: React.CSSProperties
}

/**
 * Grid item props
 */
export interface GridItemProps {
    /**
     * Column span
     */
    colSpan?: ResponsiveValue<number>

    /**
     * Row span
     */
    rowSpan?: ResponsiveValue<number>

    /**
     * Column start position
     */
    colStart?: ResponsiveValue<number>

    /**
     * Column end position
     */
    colEnd?: ResponsiveValue<number>

    /**
     * Row start position
     */
    rowStart?: ResponsiveValue<number>

    /**
     * Row end position
     */
    rowEnd?: ResponsiveValue<number>

    /**
     * Self alignment
     */
    alignSelf?: Alignment

    /**
     * Self justification
     */
    justifySelf?: Justify

    /**
     * Custom class name
     */
    className?: string

    /**
     * Children
     */
    children: React.ReactNode

    /**
     * Render as different element
     */
    as?: React.ElementType

    // Allow style prop
    style?: React.CSSProperties
}
