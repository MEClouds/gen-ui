/**
 * GenUI GenericRenderer
 * 
 * Schema-to-UI mapping system with pluggable renderers.
 * Used by Form, List, and Table systems for consistent data display.
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Check, X, Star, ExternalLink, Mail, Phone } from 'lucide-react'
import type {
    GenericRendererProps,
    FieldRendererProps,
    FieldSchema,
    RenderSchema,
    RenderFieldType,
    RendererMap,
    RendererProps,
} from './types'

// ============================================================================
// Default Renderers
// ============================================================================

function TextRenderer({ value, schema, className }: RendererProps<string>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    let text = String(value)

    if (schema?.format?.truncate && text.length > schema.format.truncate) {
        text = text.slice(0, schema.format.truncate) + '...'
    }

    if (schema?.format?.prefix) {
        text = schema.format.prefix + text
    }

    if (schema?.format?.suffix) {
        text = text + schema.format.suffix
    }

    return <span className={className}>{text}</span>
}

function NumberRenderer({ value, schema, className }: RendererProps<number>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    const num = Number(value)
    const locale = schema?.format?.locale ?? 'en-US'
    const decimals = schema?.format?.decimals

    let formatted = decimals !== undefined
        ? num.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : num.toLocaleString(locale)

    if (schema?.format?.prefix) {
        formatted = schema.format.prefix + formatted
    }

    if (schema?.format?.suffix) {
        formatted = formatted + schema.format.suffix
    }

    return <span className={cn('tabular-nums', className)}>{formatted}</span>
}

function BooleanRenderer({ value, schema, className }: RendererProps<boolean>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    return value ? (
        <Check className={cn('size-4 text-green-600', className)} />
    ) : (
        <X className={cn('size-4 text-muted-foreground', className)} />
    )
}

function DateRenderer({ value, schema, className }: RendererProps<string | Date>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    const date = value instanceof Date ? value : new Date(value)
    const locale = schema?.format?.locale ?? 'en-US'

    let formatted: string
    if (schema?.type === 'datetime') {
        formatted = date.toLocaleString(locale)
    } else if (schema?.type === 'time') {
        formatted = date.toLocaleTimeString(locale)
    } else {
        formatted = date.toLocaleDateString(locale)
    }

    return <span className={className}>{formatted}</span>
}

function CurrencyRenderer({ value, schema, className }: RendererProps<number>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    const num = Number(value)
    const locale = schema?.format?.locale ?? 'en-US'
    const currency = schema?.format?.currency ?? 'USD'

    const formatted = num.toLocaleString(locale, {
        style: 'currency',
        currency,
    })

    return <span className={cn('tabular-nums', className)}>{formatted}</span>
}

function PercentageRenderer({ value, schema, className }: RendererProps<number>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    const num = Number(value)
    const locale = schema?.format?.locale ?? 'en-US'
    const decimals = schema?.format?.decimals ?? 0

    const formatted = num.toLocaleString(locale, {
        style: 'percent',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    })

    return <span className={cn('tabular-nums', className)}>{formatted}</span>
}

function EmailRenderer({ value, schema, className }: RendererProps<string>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    return (
        <a
            href={`mailto:${value}`}
            className={cn('inline-flex items-center gap-1 text-primary hover:underline', className)}
        >
            <Mail className="size-3" />
            {value}
        </a>
    )
}

function UrlRenderer({ value, schema, className }: RendererProps<string>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    const displayText = schema?.format?.truncate
        ? value.slice(0, schema.format.truncate) + '...'
        : value.replace(/^https?:\/\//, '')

    return (
        <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className={cn('inline-flex items-center gap-1 text-primary hover:underline', className)}
        >
            {displayText}
            <ExternalLink className="size-3" />
        </a>
    )
}

function PhoneRenderer({ value, schema, className }: RendererProps<string>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    return (
        <a
            href={`tel:${value}`}
            className={cn('inline-flex items-center gap-1 text-primary hover:underline', className)}
        >
            <Phone className="size-3" />
            {value}
        </a>
    )
}

function BadgeRenderer({ value, schema, className }: RendererProps<string>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    const variant = schema?.format?.badgeVariant ?? 'secondary'
    const colorMap = schema?.format?.badgeColors

    const style = colorMap?.[String(value)]
        ? { backgroundColor: colorMap[String(value)] }
        : undefined

    return (
        <Badge variant={variant} className={className} style={style}>
            {String(value)}
        </Badge>
    )
}

function AvatarRenderer({ value, schema, className }: RendererProps<string>) {
    const sizeMap = {
        sm: 'size-8',
        md: 'size-10',
        lg: 'size-12',
    }

    const size = schema?.format?.avatarSize ?? 'md'

    return (
        <Avatar className={cn(sizeMap[size], className)}>
            <AvatarImage src={value ?? undefined} />
            <AvatarFallback>
                {schema?.label?.slice(0, 2).toUpperCase() ?? '??'}
            </AvatarFallback>
        </Avatar>
    )
}

function ImageRenderer({ value, schema, className }: RendererProps<string>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    return (
        <img
            src={value}
            alt={schema?.label ?? ''}
            width={schema?.format?.imageWidth}
            height={schema?.format?.imageHeight}
            className={cn('rounded object-cover', className)}
        />
    )
}

function ProgressRenderer({ value, schema, className }: RendererProps<number>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    const max = schema?.format?.progressMax ?? 100
    const percentage = (Number(value) / max) * 100

    return (
        <div className={cn('flex items-center gap-2', className)}>
            <Progress value={percentage} className="flex-1" />
            <span className="text-sm text-muted-foreground tabular-nums">
                {Math.round(percentage)}%
            </span>
        </div>
    )
}

function RatingRenderer({ value, schema, className }: RendererProps<number>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    const max = schema?.format?.ratingMax ?? 5
    const rating = Math.min(Number(value), max)

    return (
        <div className={cn('flex items-center gap-0.5', className)}>
            {Array.from({ length: max }).map((_, i) => (
                <Star
                    key={i}
                    className={cn(
                        'size-4',
                        i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                    )}
                />
            ))}
        </div>
    )
}

function ColorRenderer({ value, schema, className }: RendererProps<string>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    return (
        <div className={cn('flex items-center gap-2', className)}>
            <div
                className="size-5 rounded border"
                style={{ backgroundColor: value }}
            />
            <span className="text-sm font-mono">{value}</span>
        </div>
    )
}

function JsonRenderer({ value, schema, className }: RendererProps<unknown>) {
    if (value === null || value === undefined) {
        return <span className={cn('text-muted-foreground', className)}>{schema?.fallback ?? '—'}</span>
    }

    return (
        <pre className={cn('text-xs font-mono bg-muted p-2 rounded overflow-auto', className)}>
            {JSON.stringify(value, null, 2)}
        </pre>
    )
}

// ============================================================================
// Default Renderer Map
// ============================================================================

const defaultRenderers: RendererMap = {
    text: TextRenderer as React.ComponentType<RendererProps>,
    number: NumberRenderer as React.ComponentType<RendererProps>,
    boolean: BooleanRenderer as React.ComponentType<RendererProps>,
    date: DateRenderer as React.ComponentType<RendererProps>,
    datetime: DateRenderer as React.ComponentType<RendererProps>,
    time: DateRenderer as React.ComponentType<RendererProps>,
    currency: CurrencyRenderer as React.ComponentType<RendererProps>,
    percentage: PercentageRenderer as React.ComponentType<RendererProps>,
    email: EmailRenderer as React.ComponentType<RendererProps>,
    url: UrlRenderer as React.ComponentType<RendererProps>,
    phone: PhoneRenderer as React.ComponentType<RendererProps>,
    badge: BadgeRenderer as React.ComponentType<RendererProps>,
    tag: BadgeRenderer as React.ComponentType<RendererProps>,
    avatar: AvatarRenderer as React.ComponentType<RendererProps>,
    image: ImageRenderer as React.ComponentType<RendererProps>,
    progress: ProgressRenderer as React.ComponentType<RendererProps>,
    rating: RatingRenderer as React.ComponentType<RendererProps>,
    color: ColorRenderer as React.ComponentType<RendererProps>,
    json: JsonRenderer as React.ComponentType<RendererProps>,
}

// ============================================================================
// Field Renderer Component
// ============================================================================

/**
 * FieldRenderer
 * 
 * Renders a single field value based on its schema.
 */
export function FieldRenderer({
    fieldKey,
    value,
    schema,
    renderers,
    showLabel = true,
    labelPosition = 'top',
    className,
}: FieldRendererProps) {
    const mergedRenderers = { ...defaultRenderers, ...renderers }
    const Renderer = mergedRenderers[schema.type]

    if (!Renderer) {
        console.warn(`No renderer found for type: ${schema.type}`)
        return (
            <span className="text-muted-foreground">
                {value !== null && value !== undefined ? String(value) : '—'}
            </span>
        )
    }

    const renderedValue = (
        <Renderer
            value={value}
            schema={schema}
            className={schema.className}
        />
    )

    if (!showLabel || !schema.label) {
        return <div className={className}>{renderedValue}</div>
    }

    if (labelPosition === 'inline') {
        return (
            <div className={cn('flex items-center gap-2', className)}>
                <span className="text-sm text-muted-foreground">{schema.label}:</span>
                {renderedValue}
            </div>
        )
    }

    if (labelPosition === 'left') {
        return (
            <div className={cn('flex items-start gap-4', className)}>
                <span className="text-sm font-medium text-muted-foreground min-w-[120px]">
                    {schema.label}
                </span>
                {renderedValue}
            </div>
        )
    }

    return (
        <div className={cn('space-y-1', className)}>
            <span className="text-sm font-medium text-muted-foreground">
                {schema.label}
            </span>
            <div>{renderedValue}</div>
        </div>
    )
}

// ============================================================================
// GenericRenderer Component
// ============================================================================

/**
 * GenericRenderer
 * 
 * Schema-to-UI mapping system for rendering data objects.
 * 
 * @example
 * ```tsx
 * <GenericRenderer
 *   data={user}
 *   schema={{
 *     name: { key: 'name', type: 'text', label: 'Name' },
 *     email: { key: 'email', type: 'email', label: 'Email' },
 *     status: { key: 'status', type: 'badge', label: 'Status' },
 *   }}
 *   layout="grid"
 *   columns={2}
 * />
 * ```
 */
export function GenericRenderer({
    data,
    schema,
    renderers,
    layout = 'stacked',
    showLabels = true,
    labelPosition = 'top',
    columns = 2,
    gap = 'md',
    className,
    itemClassName,
}: GenericRendererProps) {
    // Normalize schema
    const normalizedSchema: Record<string, FieldSchema> = {}
    for (const [key, value] of Object.entries(schema)) {
        if (typeof value === 'string') {
            normalizedSchema[key] = { key, type: value }
        } else {
            normalizedSchema[key] = value
        }
    }

    // Filter visible fields
    const visibleFields = Object.entries(normalizedSchema).filter(
        ([, fieldSchema]) => !fieldSchema.hidden
    )

    // Gap classes
    const gapClasses = {
        none: 'gap-0',
        sm: 'gap-2',
        md: 'gap-4',
        lg: 'gap-6',
    }

    // Column classes
    const columnClasses: Record<number, string> = {
        1: 'grid-cols-1',
        2: 'grid-cols-2',
        3: 'grid-cols-3',
        4: 'grid-cols-4',
    }

    // Get value from data
    const getValue = (key: string): unknown => {
        const keys = key.split('.')
        let value: unknown = data
        for (const k of keys) {
            if (value && typeof value === 'object') {
                value = (value as Record<string, unknown>)[k]
            } else {
                return undefined
            }
        }
        return value
    }

    // Render fields
    const fields = visibleFields.map(([key, fieldSchema]) => (
        <FieldRenderer
            key={key}
            fieldKey={key}
            value={getValue(fieldSchema.key)}
            schema={fieldSchema}
            renderers={renderers}
            showLabel={showLabels}
            labelPosition={labelPosition}
            className={itemClassName}
        />
    ))

    // Layout classes
    const layoutClasses = {
        inline: cn('flex flex-wrap items-center', gapClasses[gap]),
        stacked: cn('flex flex-col', gapClasses[gap]),
        grid: cn('grid', columnClasses[columns] ?? 'grid-cols-2', gapClasses[gap]),
        table: cn('divide-y'),
    }

    return (
        <div className={cn(layoutClasses[layout], className)}>
            {fields}
        </div>
    )
}

// ============================================================================
// Exports
// ============================================================================

export { defaultRenderers }
export type {
    GenericRendererProps,
    FieldRendererProps,
    FieldSchema,
    RenderSchema,
    RenderFieldType,
    RendererMap,
    RendererProps,
}
