/**
 * GenUI Field Registry
 * 
 * Default field renderers for GenericForm.
 * Uses shadcn/ui components internally but exposes a clean API.
 */

import * as React from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import type {
    FieldRegistry,
    FieldRendererProps,
    TextFieldConfig,
    NumberFieldConfig,
    TextareaFieldConfig,
    SelectFieldConfig,
    CheckboxFieldConfig,
    SwitchFieldConfig,
    RadioFieldConfig,
    RangeFieldConfig,
    SelectOption,
} from './types'

// ============================================================================
// Text Field Renderer
// ============================================================================

const TextFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    readOnly,
    config,
}: FieldRendererProps<string>) => {
    const textConfig = config as TextFieldConfig

    return (
        <Input
            id={name}
            name={name}
            type={textConfig.type}
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            placeholder={textConfig.placeholder}
            disabled={disabled}
            readOnly={readOnly}
            minLength={textConfig.minLength}
            maxLength={textConfig.maxLength}
            pattern={textConfig.pattern}
            autoComplete={textConfig.autoComplete}
            autoFocus={textConfig.autoFocus}
            aria-invalid={!!error}
            aria-describedby={error ? `${name}-error` : undefined}
            className={cn(textConfig.className)}
        />
    )
})

// ============================================================================
// Number Field Renderer
// ============================================================================

const NumberFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    readOnly,
    config,
}: FieldRendererProps<number>) => {
    const numberConfig = config as NumberFieldConfig

    return (
        <Input
            id={name}
            name={name}
            type="number"
            value={value ?? ''}
            onChange={(e) => {
                const val = e.target.value
                onChange(val === '' ? undefined as unknown as number : Number(val))
            }}
            onBlur={onBlur}
            placeholder={numberConfig.placeholder}
            disabled={disabled}
            readOnly={readOnly}
            min={numberConfig.min}
            max={numberConfig.max}
            step={numberConfig.step}
            autoFocus={numberConfig.autoFocus}
            aria-invalid={!!error}
            aria-describedby={error ? `${name}-error` : undefined}
            className={cn(numberConfig.className)}
        />
    )
})

// ============================================================================
// Textarea Field Renderer
// ============================================================================

const TextareaFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    readOnly,
    config,
}: FieldRendererProps<string>) => {
    const textareaConfig = config as TextareaFieldConfig

    return (
        <Textarea
            id={name}
            name={name}
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            placeholder={textareaConfig.placeholder}
            disabled={disabled}
            readOnly={readOnly}
            rows={textareaConfig.rows ?? 3}
            minLength={textareaConfig.minLength}
            maxLength={textareaConfig.maxLength}
            autoFocus={textareaConfig.autoFocus}
            aria-invalid={!!error}
            aria-describedby={error ? `${name}-error` : undefined}
            className={cn(
                textareaConfig.resize === 'none' && 'resize-none',
                textareaConfig.resize === 'vertical' && 'resize-y',
                textareaConfig.resize === 'horizontal' && 'resize-x',
                textareaConfig.className
            )}
        />
    )
})

// ============================================================================
// Select Field Renderer
// ============================================================================

const SelectFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    config,
}: FieldRendererProps<string | number>) => {
    const selectConfig = config as SelectFieldConfig
    const [options, setOptions] = React.useState<SelectOption[]>([])
    const [isLoading, setIsLoading] = React.useState(false)

    React.useEffect(() => {
        const loadOptions = async () => {
            if (typeof selectConfig.options === 'function') {
                setIsLoading(true)
                try {
                    const result = await selectConfig.options()
                    setOptions(result)
                } finally {
                    setIsLoading(false)
                }
            } else {
                setOptions(selectConfig.options)
            }
        }
        loadOptions()
    }, [selectConfig.options])

    return (
        <Select
            value={value?.toString() ?? ''}
            onValueChange={(val) => {
                const option = options.find((o) => o.value.toString() === val)
                onChange(option?.value ?? val)
            }}
            disabled={disabled || isLoading}
        >
            <SelectTrigger
                id={name}
                onBlur={onBlur}
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
                className={cn(selectConfig.className)}
            >
                <SelectValue placeholder={selectConfig.placeholder ?? 'Select...'} />
            </SelectTrigger>
            <SelectContent>
                {options.map((option) => (
                    <SelectItem
                        key={option.value.toString()}
                        value={option.value.toString()}
                        disabled={option.disabled}
                    >
                        <span className="flex items-center gap-2">
                            {option.icon}
                            <span>{option.label}</span>
                        </span>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
})

// ============================================================================
// Checkbox Field Renderer
// ============================================================================

const CheckboxFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    config,
}: FieldRendererProps<boolean>) => {
    const checkboxConfig = config as CheckboxFieldConfig

    return (
        <div className="flex items-center gap-2">
            <Checkbox
                id={name}
                checked={value ?? false}
                onCheckedChange={(checked) => onChange(checked === true)}
                onBlur={onBlur}
                disabled={disabled}
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
                className={cn(checkboxConfig.className)}
            />
            {checkboxConfig.checkboxLabel && (
                <Label
                    htmlFor={name}
                    className="text-sm font-normal cursor-pointer"
                >
                    {checkboxConfig.checkboxLabel}
                </Label>
            )}
        </div>
    )
})

// ============================================================================
// Switch Field Renderer
// ============================================================================

const SwitchFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    config,
}: FieldRendererProps<boolean>) => {
    const switchConfig = config as SwitchFieldConfig

    return (
        <div className="flex items-center gap-2">
            <Switch
                id={name}
                checked={value ?? false}
                onCheckedChange={(checked) => onChange(checked)}
                onBlur={onBlur}
                disabled={disabled}
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
                className={cn(switchConfig.className)}
            />
            {switchConfig.switchLabel && (
                <Label
                    htmlFor={name}
                    className="text-sm font-normal cursor-pointer"
                >
                    {switchConfig.switchLabel}
                </Label>
            )}
        </div>
    )
})

// ============================================================================
// Radio Field Renderer
// ============================================================================

const RadioFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    config,
}: FieldRendererProps<string | number>) => {
    const radioConfig = config as RadioFieldConfig

    return (
        <RadioGroup
            value={value?.toString() ?? ''}
            onValueChange={(val) => {
                const option = radioConfig.options.find((o) => o.value.toString() === val)
                onChange(option?.value ?? val)
            }}
            onBlur={onBlur}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={error ? `${name}-error` : undefined}
            className={cn(
                'flex gap-4',
                radioConfig.orientation === 'vertical' && 'flex-col gap-2',
                radioConfig.className
            )}
        >
            {radioConfig.options.map((option) => (
                <div key={option.value.toString()} className="flex items-center gap-2">
                    <RadioGroupItem
                        value={option.value.toString()}
                        id={`${name}-${option.value}`}
                        disabled={option.disabled}
                    />
                    <Label
                        htmlFor={`${name}-${option.value}`}
                        className="text-sm font-normal cursor-pointer"
                    >
                        {option.label}
                    </Label>
                </div>
            ))}
        </RadioGroup>
    )
})

// ============================================================================
// Range Field Renderer
// ============================================================================

const RangeFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    config,
}: FieldRendererProps<number>) => {
    const rangeConfig = config as RangeFieldConfig

    return (
        <div className="flex items-center gap-4">
            <Slider
                id={name}
                value={[value ?? rangeConfig.min]}
                onValueChange={([val]) => onChange(val)}
                onBlur={onBlur}
                min={rangeConfig.min}
                max={rangeConfig.max}
                step={rangeConfig.step ?? 1}
                disabled={disabled}
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
                className={cn('flex-1', rangeConfig.className)}
            />
            {rangeConfig.showValue && (
                <span className="text-sm text-muted-foreground min-w-[3ch] text-right">
                    {value ?? rangeConfig.min}
                </span>
            )}
        </div>
    )
})

// ============================================================================
// Date Field Renderer
// ============================================================================

const DateFieldRenderer = React.memo(({
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    readOnly,
    config,
}: FieldRendererProps<string>) => {
    const inputType = config.type === 'datetime' ? 'datetime-local' : config.type

    return (
        <Input
            id={name}
            name={name}
            type={inputType}
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            placeholder={config.placeholder}
            disabled={disabled}
            readOnly={readOnly}
            autoFocus={config.autoFocus}
            aria-invalid={!!error}
            aria-describedby={error ? `${name}-error` : undefined}
            className={cn(config.className)}
        />
    )
})

// ============================================================================
// Hidden Field Renderer
// ============================================================================

const HiddenFieldRenderer = React.memo(({
    name,
    value,
}: FieldRendererProps<string>) => {
    return <input type="hidden" name={name} value={value ?? ''} />
})

// ============================================================================
// Default Field Registry
// ============================================================================

export const defaultFieldRegistry: FieldRegistry = {
    text: TextFieldRenderer as React.ComponentType<FieldRendererProps>,
    email: TextFieldRenderer as React.ComponentType<FieldRendererProps>,
    password: TextFieldRenderer as React.ComponentType<FieldRendererProps>,
    number: NumberFieldRenderer as React.ComponentType<FieldRendererProps>,
    textarea: TextareaFieldRenderer as React.ComponentType<FieldRendererProps>,
    select: SelectFieldRenderer as React.ComponentType<FieldRendererProps>,
    checkbox: CheckboxFieldRenderer as React.ComponentType<FieldRendererProps>,
    switch: SwitchFieldRenderer as React.ComponentType<FieldRendererProps>,
    radio: RadioFieldRenderer as React.ComponentType<FieldRendererProps>,
    range: RangeFieldRenderer as React.ComponentType<FieldRendererProps>,
    date: DateFieldRenderer as React.ComponentType<FieldRendererProps>,
    datetime: DateFieldRenderer as React.ComponentType<FieldRendererProps>,
    time: DateFieldRenderer as React.ComponentType<FieldRendererProps>,
    hidden: HiddenFieldRenderer as React.ComponentType<FieldRendererProps>,
}

// ============================================================================
// Field Registry Context
// ============================================================================

const FieldRegistryContext = React.createContext<FieldRegistry>(defaultFieldRegistry)

export interface FieldRegistryProviderProps {
    children: React.ReactNode
    registry?: Partial<FieldRegistry>
}

/**
 * Field Registry Provider
 * 
 * Allows customizing field renderers for GenericForm.
 */
export function FieldRegistryProvider({ children, registry }: FieldRegistryProviderProps) {
    const parentRegistry = React.useContext(FieldRegistryContext)

    const mergedRegistry = React.useMemo(
        () => ({ ...parentRegistry, ...registry }),
        [parentRegistry, registry]
    )

    return (
        <FieldRegistryContext.Provider value={mergedRegistry}>
            {children}
        </FieldRegistryContext.Provider>
    )
}

/**
 * Hook to access field registry
 */
export function useFieldRegistry(): FieldRegistry {
    return React.useContext(FieldRegistryContext)
}

/**
 * Hook to get a specific field renderer
 */
export function useFieldRenderer(type: string): React.ComponentType<FieldRendererProps> | undefined {
    const registry = useFieldRegistry()
    return registry[type as keyof FieldRegistry]
}
