/**
 * GenUI Renderer Types
 * 
 * Type definitions for the GenericRenderer system.
 */

// ============================================================================
// Schema Types
// ============================================================================

/**
 * Field type for rendering
 */
export type RenderFieldType =
    | 'text'
    | 'number'
    | 'boolean'
    | 'date'
    | 'datetime'
    | 'time'
    | 'currency'
    | 'percentage'
    | 'email'
    | 'url'
    | 'phone'
    | 'badge'
    | 'tag'
    | 'avatar'
    | 'image'
    | 'icon'
    | 'progress'
    | 'rating'
    | 'color'
    | 'json'
    | 'code'
    | 'markdown'
    | 'html'
    | 'custom'

/**
 * Field schema definition
 */
export interface FieldSchema {
    /**
     * Field key in data object
     */
    key: string

    /**
     * Field type for rendering
     */
    type: RenderFieldType

    /**
     * Display label
     */
    label?: string

    /**
     * Format options
     */
    format?: FieldFormatOptions

    /**
     * Fallback value when null/undefined
     */
    fallback?: React.ReactNode

    /**
     * Hide field
     */
    hidden?: boolean

    /**
     * Custom class name
     */
    className?: string
}

/**
 * Format options for different field types
 */
export interface FieldFormatOptions {
    /**
     * Date/time format
     */
    dateFormat?: string

    /**
     * Number format locale
     */
    locale?: string

    /**
     * Currency code
     */
    currency?: string

    /**
     * Decimal places
     */
    decimals?: number

    /**
     * Prefix string
     */
    prefix?: string

    /**
     * Suffix string
     */
    suffix?: string

    /**
     * Truncate text length
     */
    truncate?: number

    /**
     * Badge variant
     */
    badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline'

    /**
     * Badge color map
     */
    badgeColors?: Record<string, string>

    /**
     * Avatar size
     */
    avatarSize?: 'sm' | 'md' | 'lg'

    /**
     * Image dimensions
     */
    imageWidth?: number
    imageHeight?: number

    /**
     * Progress max value
     */
    progressMax?: number

    /**
     * Rating max value
     */
    ratingMax?: number

    /**
     * Code language
     */
    codeLanguage?: string
}

/**
 * Render schema - map of field keys to schemas
 */
export type RenderSchema = Record<string, FieldSchema | RenderFieldType>

// ============================================================================
// Renderer Types
// ============================================================================

/**
 * Renderer component props
 */
export interface RendererProps<T = unknown> {
    /**
     * Value to render
     */
    value: T

    /**
     * Field schema
     */
    schema?: FieldSchema

    /**
     * Custom class name
     */
    className?: string
}

/**
 * Renderer component type
 */
export type Renderer<T = unknown> = React.ComponentType<RendererProps<T>>

/**
 * Renderer map
 */
export type RendererMap = Partial<Record<RenderFieldType, Renderer>>

// ============================================================================
// GenericRenderer Props
// ============================================================================

/**
 * GenericRenderer props
 */
export interface GenericRendererProps {
    /**
     * Data object to render
     */
    data: Record<string, unknown>

    /**
     * Render schema
     */
    schema: RenderSchema

    /**
     * Custom renderers
     */
    renderers?: RendererMap

    /**
     * Layout mode
     */
    layout?: 'inline' | 'stacked' | 'grid' | 'table'

    /**
     * Show labels
     */
    showLabels?: boolean

    /**
     * Label position
     */
    labelPosition?: 'top' | 'left' | 'inline'

    /**
     * Grid columns (for grid layout)
     */
    columns?: number

    /**
     * Gap between items
     */
    gap?: 'none' | 'sm' | 'md' | 'lg'

    /**
     * Custom class name
     */
    className?: string

    /**
     * Item class name
     */
    itemClassName?: string
}

/**
 * Single field renderer props
 */
export interface FieldRendererProps {
    /**
     * Field key
     */
    fieldKey: string

    /**
     * Field value
     */
    value: unknown

    /**
     * Field schema
     */
    schema: FieldSchema

    /**
     * Custom renderers
     */
    renderers?: RendererMap

    /**
     * Show label
     */
    showLabel?: boolean

    /**
     * Label position
     */
    labelPosition?: 'top' | 'left' | 'inline'

    /**
     * Custom class name
     */
    className?: string
}
