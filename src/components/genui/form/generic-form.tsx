/**
 * GenUI GenericForm
 * 
 * Schema-driven form system with automatic validation,
 * layout management, and accessible error handling.
 */

import * as React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useFieldRegistry } from './field-registry'
import { useResponsiveValue } from '../core/hooks'
import type {
    FormSchema,
    FormValues,
    GenericFormProps,
    FieldConfig,
    FormSection,
} from './types'
import { Loader2 } from 'lucide-react'

// ============================================================================
// Spacing Map
// ============================================================================

const gapMap = {
    none: 'gap-0',
    xs: 'gap-1',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
    '2xl': 'gap-10',
    '3xl': 'gap-12',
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
    12: 'grid-cols-12',
}

const colSpanMap: Record<number, string> = {
    1: 'col-span-1',
    2: 'col-span-2',
    3: 'col-span-3',
    4: 'col-span-4',
    5: 'col-span-5',
    6: 'col-span-6',
    12: 'col-span-12',
}

// ============================================================================
// Form Field Component
// ============================================================================

interface FormFieldWrapperProps {
    name: string
    config: FieldConfig
    error?: string
    children: React.ReactNode
    colSpan?: number
}

function FormFieldWrapper({
    name,
    config,
    error,
    children,
    colSpan,
}: FormFieldWrapperProps) {
    if (config.type === 'hidden') {
        return <>{children}</>
    }

    const showLabel = config.type !== 'checkbox' && config.type !== 'switch'

    return (
        <div
            className={cn(
                'flex flex-col gap-2',
                colSpan && colSpanMap[colSpan]
            )}
        >
            {showLabel && config.label && (
                <Label
                    htmlFor={name}
                    className={cn(
                        'text-sm font-medium',
                        error && 'text-destructive'
                    )}
                >
                    {config.label}
                    {config.required && (
                        <span className="text-destructive ml-1" aria-hidden="true">
                            *
                        </span>
                    )}
                </Label>
            )}

            {children}

            {config.description && !error && (
                <p
                    id={`${name}-description`}
                    className="text-sm text-muted-foreground"
                >
                    {config.description}
                </p>
            )}

            {error && (
                <p
                    id={`${name}-error`}
                    className="text-sm text-destructive"
                    role="alert"
                >
                    {error}
                </p>
            )}
        </div>
    )
}

// ============================================================================
// Form Section Component
// ============================================================================

interface FormSectionWrapperProps {
    section: FormSection
    children: React.ReactNode
    columns: number
    gap: string
}

function FormSectionWrapper({
    section,
    children,
    columns,
    gap,
}: FormSectionWrapperProps) {
    const [isCollapsed, setIsCollapsed] = React.useState(
        section.defaultCollapsed ?? false
    )

    const sectionColumns = section.layout?.columns ?? columns
    const sectionGap = section.layout?.gap ?? gap

    const content = (
        <div
            className={cn(
                'grid',
                columnMap[typeof sectionColumns === 'number' ? sectionColumns : 1],
                gapMap[sectionGap as keyof typeof gapMap] ?? 'gap-4'
            )}
        >
            {children}
        </div>
    )

    if (!section.title && !section.collapsible) {
        return content
    }

    return (
        <fieldset className="border-0 p-0 m-0">
            {section.title && (
                <legend className="sr-only">{section.title}</legend>
            )}

            <div className="space-y-4">
                {section.title && (
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold">{section.title}</h3>
                            {section.description && (
                                <p className="text-sm text-muted-foreground">
                                    {section.description}
                                </p>
                            )}
                        </div>

                        {section.collapsible && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsCollapsed(!isCollapsed)}
                                aria-expanded={!isCollapsed}
                            >
                                {isCollapsed ? 'Expand' : 'Collapse'}
                            </Button>
                        )}
                    </div>
                )}

                {!isCollapsed && content}
            </div>
        </fieldset>
    )
}

// ============================================================================
// GenericForm Component
// ============================================================================

/**
 * GenericForm
 * 
 * A schema-driven form system that handles validation, layout, and accessibility.
 * 
 * @example
 * ```tsx
 * <GenericForm
 *   schema={userSchema}
 *   defaultValues={{ name: '', email: '' }}
 *   onSubmit={handleSubmit}
 *   fields={{
 *     name: { type: 'text', label: 'Name' },
 *     email: { type: 'email', label: 'Email' },
 *   }}
 * />
 * ```
 */
export function GenericForm<T extends FormSchema>({
    schema,
    defaultValues,
    values,
    fields,
    layout,
    onSubmit,
    onChange,
    validationMode = 'onBlur',
    revalidateMode = 'onChange',
    actions,
    showSubmit = true,
    submitLabel = 'Submit',
    showReset = false,
    resetLabel = 'Reset',
    isLoading = false,
    disabled = false,
    readOnly = false,
    className,
    id,
    autoFocus = false,
    renderWrapper,
    renderActions,
    renderField,
}: GenericFormProps<T>) {
    const fieldRegistry = useFieldRegistry()

    // Resolve responsive columns
    const columns = useResponsiveValue(layout?.columns ?? 1, 1)
    const gap = layout?.gap ?? 'md'

    // Initialize form
    const form = useForm<FormValues<T>>({
        resolver: zodResolver(schema),
        defaultValues: defaultValues as FormValues<T>,
        values,
        mode: validationMode,
        reValidateMode: revalidateMode,
    })

    const {
        control,
        handleSubmit: formHandleSubmit,
        reset,
        formState: { errors, isSubmitting, isValid, isDirty },
        watch,
    } = form

    // Watch for changes
    React.useEffect(() => {
        if (onChange) {
            const subscription = watch((value) => {
                onChange(value as Partial<FormValues<T>>)
            })
            return () => subscription.unsubscribe()
        }
    }, [watch, onChange])

    // Get field names in order
    const fieldNames = React.useMemo(() => {
        if (layout?.order) {
            return layout.order
        }
        return Object.keys(fields)
    }, [fields, layout?.order])

    // Get current form values for conditional logic
    const currentValues = watch()

    // Check if field should be hidden
    const isFieldHidden = (config: FieldConfig): boolean => {
        if (typeof config.hidden === 'function') {
            return config.hidden(currentValues as Record<string, unknown>)
        }
        return config.hidden ?? false
    }

    // Check if field should be disabled
    const isFieldDisabled = (config: FieldConfig): boolean => {
        if (disabled) return true
        if (config.disabled) return true
        if (config.disabledWhen) {
            return config.disabledWhen(currentValues as Record<string, unknown>)
        }
        return false
    }

    // Render a single field
    const renderFormField = (name: string) => {
        const config = fields[name as keyof typeof fields]
        if (!config) return null
        if (isFieldHidden(config)) return null

        const fieldError = errors[name as keyof typeof errors]
        const errorMessage = fieldError?.message as string | undefined

        const fieldDisabled = isFieldDisabled(config) || isLoading
        const fieldReadOnly = readOnly || config.readOnly

        // Resolve responsive colSpan
        const colSpan = typeof config.colSpan === 'number'
            ? config.colSpan
            : typeof config.colSpan === 'object'
                ? (config.colSpan as Record<string, number>).base ?? 1
                : 1

        // Custom field renderer
        if (renderField) {
            return (
                <Controller
                    key={name}
                    name={name as keyof FormValues<T>}
                    control={control}
                    render={({ field }) => (
                        <FormFieldWrapper
                            name={name}
                            config={config}
                            error={errorMessage}
                            colSpan={colSpan}
                        >
                            {renderField({
                                name,
                                config,
                                value: field.value,
                                error: errorMessage,
                                onChange: field.onChange,
                                onBlur: field.onBlur,
                                disabled: fieldDisabled,
                                readOnly: fieldReadOnly,
                            })}
                        </FormFieldWrapper>
                    )}
                />
            )
        }

        // Custom field type
        if (config.type === 'custom' && 'render' in config) {
            return (
                <Controller
                    key={name}
                    name={name as keyof FormValues<T>}
                    control={control}
                    render={({ field }) => (
                        <FormFieldWrapper
                            name={name}
                            config={config}
                            error={errorMessage}
                            colSpan={colSpan}
                        >
                            {config.render({
                                value: field.value,
                                onChange: field.onChange,
                                onBlur: field.onBlur,
                                error: errorMessage,
                                name,
                                disabled: fieldDisabled,
                                readOnly: fieldReadOnly,
                            })}
                        </FormFieldWrapper>
                    )}
                />
            )
        }

        // Get field renderer from registry
        const FieldRenderer = fieldRegistry[config.type]
        if (!FieldRenderer) {
            console.warn(`No renderer found for field type: ${config.type}`)
            return null
        }

        return (
            <Controller
                key={name}
                name={name as keyof FormValues<T>}
                control={control}
                render={({ field }) => (
                    <FormFieldWrapper
                        name={name}
                        config={config}
                        error={errorMessage}
                        colSpan={colSpan}
                    >
                        <FieldRenderer
                            name={name}
                            value={field.value}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            error={errorMessage}
                            disabled={fieldDisabled}
                            readOnly={fieldReadOnly}
                            config={config}
                        />
                    </FormFieldWrapper>
                )}
            />
        )
    }

    // Render fields by section or flat
    const renderFields = () => {
        if (layout?.sections && layout.sections.length > 0) {
            return layout.sections.map((section) => (
                <FormSectionWrapper
                    key={section.id}
                    section={section}
                    columns={columns}
                    gap={gap}
                >
                    {section.fields.map(renderFormField)}
                </FormSectionWrapper>
            ))
        }

        return (
            <div
                className={cn(
                    'grid',
                    columnMap[columns],
                    gapMap[gap]
                )}
            >
                {fieldNames.map(renderFormField)}
            </div>
        )
    }

    // Render form actions
    const renderFormActions = () => {
        if (renderActions) {
            return renderActions({
                isSubmitting: isSubmitting || isLoading,
                isValid,
                isDirty,
                submit: formHandleSubmit(onSubmit),
                reset: () => reset(),
            })
        }

        const hasActions = actions && actions.length > 0
        const hasDefaultActions = showSubmit || showReset

        if (!hasActions && !hasDefaultActions) {
            return null
        }

        return (
            <div className="flex items-center justify-end gap-3 pt-4">
                {showReset && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => reset()}
                        disabled={isSubmitting || isLoading || !isDirty}
                    >
                        {resetLabel}
                    </Button>
                )}

                {actions?.map((action) => (
                    <Button
                        key={action.id}
                        type={action.type}
                        variant={
                            action.intent === 'danger'
                                ? 'destructive'
                                : action.intent === 'primary'
                                    ? 'default'
                                    : 'outline'
                        }
                        disabled={action.disabled || isSubmitting || isLoading}
                        onClick={action.type === 'button' ? action.onClick : undefined}
                    >
                        {action.loading && (
                            <Loader2 className="size-4 animate-spin" />
                        )}
                        {action.icon}
                        {action.label}
                    </Button>
                ))}

                {showSubmit && (
                    <Button
                        type="submit"
                        disabled={isSubmitting || isLoading || (validationMode !== 'onSubmit' && !isValid)}
                    >
                        {(isSubmitting || isLoading) && (
                            <Loader2 className="size-4 animate-spin" />
                        )}
                        {submitLabel}
                    </Button>
                )}
            </div>
        )
    }

    // Form content
    const formContent = (
        <>
            {renderFields()}
            {renderFormActions()}
        </>
    )

    // Handle submit
    const handleFormSubmit = formHandleSubmit(onSubmit)

    // Custom wrapper
    if (renderWrapper) {
        return renderWrapper({
            children: formContent,
            onSubmit: handleFormSubmit,
        })
    }

    return (
        <form
            id={id}
            onSubmit={handleFormSubmit}
            className={cn('space-y-6', className)}
            noValidate
        >
            {formContent}
        </form>
    )
}

// ============================================================================
// Exports
// ============================================================================

export type { GenericFormProps, FormSchema, FormValues }
