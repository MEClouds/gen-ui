/**
 * GenUI Form Types
 * 
 * Type definitions for the GenericForm system.
 */

import type { z } from 'zod'
import type { FieldType, ResponsiveValue, SpacingToken, Intent } from '../core/types'

// ============================================================================
// Schema Types
// ============================================================================

/**
 * Any Zod schema
 */
export type FormSchema = z.ZodObject<z.ZodRawShape>

/**
 * Infer form values from schema
 */
export type FormValues<T extends FormSchema> = z.infer<T>

// ============================================================================
// Field Configuration
// ============================================================================

/**
 * Base field configuration
 */
export interface BaseFieldConfig {
    /**
     * Field type
     */
    type: FieldType

    /**
     * Field label
     */
    label?: string

    /**
     * Field description/help text
     */
    description?: string

    /**
     * Placeholder text
     */
    placeholder?: string

    /**
     * Whether field is disabled
     */
    disabled?: boolean

    /**
     * Whether field is read-only
     */
    readOnly?: boolean

    /**
     * Whether field is required (derived from schema if not set)
     */
    required?: boolean

    /**
     * Custom class name
     */
    className?: string

    /**
     * Column span in grid layout
     */
    colSpan?: ResponsiveValue<number>

    /**
     * Hide field conditionally
     */
    hidden?: boolean | ((values: Record<string, unknown>) => boolean)

    /**
     * Disable field conditionally
     */
    disabledWhen?: (values: Record<string, unknown>) => boolean

    /**
     * Fields this field depends on for conditional logic
     */
    dependsOn?: string | string[]

    /**
     * Preserve field value when hidden
     */
    preserveState?: boolean

    /**
     * Auto-focus this field
     */
    autoFocus?: boolean
}

/**
 * Text field configuration
 */
export interface TextFieldConfig extends BaseFieldConfig {
    type: 'text' | 'email' | 'password'
    minLength?: number
    maxLength?: number
    pattern?: string
    autoComplete?: string
}

/**
 * Number field configuration
 */
export interface NumberFieldConfig extends BaseFieldConfig {
    type: 'number'
    min?: number
    max?: number
    step?: number
}

/**
 * Textarea field configuration
 */
export interface TextareaFieldConfig extends BaseFieldConfig {
    type: 'textarea'
    rows?: number
    minLength?: number
    maxLength?: number
    resize?: 'none' | 'vertical' | 'horizontal' | 'both'
}

/**
 * Select option
 */
export interface SelectOption {
    value: string | number
    label: string
    disabled?: boolean
    description?: string
    icon?: React.ReactNode
}

/**
 * Select field configuration
 */
export interface SelectFieldConfig extends BaseFieldConfig {
    type: 'select'
    options: SelectOption[] | (() => SelectOption[]) | (() => Promise<SelectOption[]>)
    searchable?: boolean
    clearable?: boolean
    multiple?: false
}

/**
 * Multi-select field configuration
 */
export interface MultiSelectFieldConfig extends BaseFieldConfig {
    type: 'multiselect'
    options: SelectOption[] | (() => SelectOption[]) | (() => Promise<SelectOption[]>)
    searchable?: boolean
    clearable?: boolean
    maxSelections?: number
}

/**
 * Checkbox field configuration
 */
export interface CheckboxFieldConfig extends BaseFieldConfig {
    type: 'checkbox'
    checkboxLabel?: string
}

/**
 * Switch field configuration
 */
export interface SwitchFieldConfig extends BaseFieldConfig {
    type: 'switch'
    switchLabel?: string
}

/**
 * Radio field configuration
 */
export interface RadioFieldConfig extends BaseFieldConfig {
    type: 'radio'
    options: SelectOption[]
    orientation?: 'horizontal' | 'vertical'
}

/**
 * Date field configuration
 */
export interface DateFieldConfig extends BaseFieldConfig {
    type: 'date' | 'datetime' | 'time'
    minDate?: Date | string
    maxDate?: Date | string
    format?: string
}

/**
 * File field configuration
 */
export interface FileFieldConfig extends BaseFieldConfig {
    type: 'file' | 'image'
    accept?: string
    maxSize?: number
    multiple?: boolean
}

/**
 * Color field configuration
 */
export interface ColorFieldConfig extends BaseFieldConfig {
    type: 'color'
    presets?: string[]
}

/**
 * Range field configuration
 */
export interface RangeFieldConfig extends BaseFieldConfig {
    type: 'range'
    min: number
    max: number
    step?: number
    showValue?: boolean
}

/**
 * Hidden field configuration
 */
export interface HiddenFieldConfig extends BaseFieldConfig {
    type: 'hidden'
}

/**
 * Custom field configuration
 */
export interface CustomFieldConfig extends BaseFieldConfig {
    type: 'custom'
    render: (props: CustomFieldRenderProps) => React.ReactNode
}

/**
 * Props passed to custom field render function
 */
export interface CustomFieldRenderProps {
    value: unknown
    onChange: (value: unknown) => void
    onBlur: () => void
    error?: string
    name: string
    disabled?: boolean
    readOnly?: boolean
}

/**
 * Union of all field configurations
 */
export type FieldConfig =
    | TextFieldConfig
    | NumberFieldConfig
    | TextareaFieldConfig
    | SelectFieldConfig
    | MultiSelectFieldConfig
    | CheckboxFieldConfig
    | SwitchFieldConfig
    | RadioFieldConfig
    | DateFieldConfig
    | FileFieldConfig
    | ColorFieldConfig
    | RangeFieldConfig
    | HiddenFieldConfig
    | CustomFieldConfig

/**
 * Field configuration map
 */
export type FieldsConfig<T extends Record<string, unknown>> = {
    [K in keyof T]?: FieldConfig
}

// ============================================================================
// Form Layout
// ============================================================================

/**
 * Form layout configuration
 */
export interface FormLayout {
    /**
     * Number of columns
     */
    columns?: ResponsiveValue<number>

    /**
     * Gap between fields
     */
    gap?: SpacingToken

    /**
     * Field order (array of field names)
     */
    order?: string[]

    /**
     * Group fields into sections
     */
    sections?: FormSection[]
}

/**
 * Form section configuration
 */
export interface FormSection {
    /**
     * Section ID
     */
    id: string

    /**
     * Section title
     */
    title?: string

    /**
     * Section description
     */
    description?: string

    /**
     * Fields in this section
     */
    fields: string[]

    /**
     * Section-specific layout
     */
    layout?: Omit<FormLayout, 'sections'>

    /**
     * Collapsible section
     */
    collapsible?: boolean

    /**
     * Default collapsed state
     */
    defaultCollapsed?: boolean
}

// ============================================================================
// Form Actions
// ============================================================================

/**
 * Form action configuration
 */
export interface FormAction {
    /**
     * Action ID
     */
    id: string

    /**
     * Action label
     */
    label: string

    /**
     * Action type
     */
    type: 'submit' | 'reset' | 'button'

    /**
     * Visual intent
     */
    intent?: Intent

    /**
     * Disabled state
     */
    disabled?: boolean

    /**
     * Loading state
     */
    loading?: boolean

    /**
     * Icon
     */
    icon?: React.ReactNode

    /**
     * Click handler (for type='button')
     */
    onClick?: () => void
}

// ============================================================================
// Form Props
// ============================================================================

/**
 * GenericForm props
 */
export interface GenericFormProps<T extends FormSchema> {
    /**
     * Zod schema for validation
     */
    schema: T

    /**
     * Default form values
     */
    defaultValues?: Partial<FormValues<T>>

    /**
     * Controlled form values
     */
    values?: FormValues<T>

    /**
     * Field configurations
     */
    fields: FieldsConfig<FormValues<T>>

    /**
     * Form layout configuration
     */
    layout?: FormLayout

    /**
     * Submit handler
     */
    onSubmit: (values: FormValues<T>) => void | Promise<void>

    /**
     * Change handler
     */
    onChange?: (values: Partial<FormValues<T>>) => void

    /**
     * Validation mode
     */
    validationMode?: 'onSubmit' | 'onBlur' | 'onChange' | 'onTouched' | 'all'

    /**
     * Revalidation mode
     */
    revalidateMode?: 'onSubmit' | 'onBlur' | 'onChange'

    /**
     * Form actions
     */
    actions?: FormAction[]

    /**
     * Show default submit button
     */
    showSubmit?: boolean

    /**
     * Submit button label
     */
    submitLabel?: string

    /**
     * Show default reset button
     */
    showReset?: boolean

    /**
     * Reset button label
     */
    resetLabel?: string

    /**
     * Loading state
     */
    isLoading?: boolean

    /**
     * Disabled state
     */
    disabled?: boolean

    /**
     * Read-only state
     */
    readOnly?: boolean

    /**
     * Custom class name
     */
    className?: string

    /**
     * Form ID
     */
    id?: string

    /**
     * Auto-focus first field
     */
    autoFocus?: boolean

    /**
     * Render custom form wrapper
     */
    renderWrapper?: (props: { children: React.ReactNode; onSubmit: () => void }) => React.ReactNode

    /**
     * Render custom actions
     */
    renderActions?: (props: FormActionsRenderProps) => React.ReactNode

    /**
     * Render custom field
     */
    renderField?: (props: FieldRenderProps) => React.ReactNode
}

/**
 * Props for custom actions renderer
 */
export interface FormActionsRenderProps {
    isSubmitting: boolean
    isValid: boolean
    isDirty: boolean
    submit: () => void
    reset: () => void
}

/**
 * Props for custom field renderer
 */
export interface FieldRenderProps {
    name: string
    config: FieldConfig
    value: unknown
    error?: string
    onChange: (value: unknown) => void
    onBlur: () => void
    disabled: boolean
    readOnly: boolean
}

// ============================================================================
// Field Registry Types
// ============================================================================

/**
 * Field renderer component props
 */
export interface FieldRendererProps<T = unknown> {
    name: string
    value: T
    onChange: (value: T) => void
    onBlur: () => void
    error?: string
    disabled?: boolean
    readOnly?: boolean
    config: FieldConfig
}

/**
 * Field renderer component type
 */
export type FieldRenderer<T = unknown> = React.ComponentType<FieldRendererProps<T>>

/**
 * Field registry map
 */
export type FieldRegistry = Partial<Record<FieldType, FieldRenderer>>
