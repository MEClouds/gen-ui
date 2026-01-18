/**
 * GenUI Core Context
 * 
 * Shared context providers for GenUI systems.
 * Provides configuration, theming, and accessibility settings.
 */

import * as React from 'react'
import type { MotionPreference, SpacingToken } from './types'

// ============================================================================
// GenUI Configuration Context
// ============================================================================

export interface GenUIConfig {
    /**
     * Default spacing scale
     */
    defaultSpacing: SpacingToken

    /**
     * Motion preference
     */
    motionPreference: MotionPreference

    /**
     * Enable strict mode for development warnings
     */
    strictMode: boolean

    /**
     * Default locale for formatting
     */
    locale: string

    /**
     * Timezone for date/time handling
     */
    timezone: string

    /**
     * Custom class name prefix
     */
    classPrefix: string
}

const defaultConfig: GenUIConfig = {
    defaultSpacing: 'md',
    motionPreference: 'full',
    strictMode: process.env.NODE_ENV === 'development',
    locale: 'en-US',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    classPrefix: 'genui',
}

const GenUIConfigContext = React.createContext<GenUIConfig>(defaultConfig)

export interface GenUIProviderProps {
    children: React.ReactNode
    config?: Partial<GenUIConfig>
}

/**
 * GenUI Provider
 * 
 * Wraps your application to provide GenUI configuration.
 */
export function GenUIProvider({ children, config }: GenUIProviderProps) {
    const mergedConfig = React.useMemo(
        () => ({ ...defaultConfig, ...config }),
        [config]
    )

    return (
        <GenUIConfigContext.Provider value={mergedConfig}>
            {children}
        </GenUIConfigContext.Provider>
    )
}

/**
 * Hook to access GenUI configuration
 */
export function useGenUIConfig(): GenUIConfig {
    return React.useContext(GenUIConfigContext)
}

// ============================================================================
// Renderer Registry Context
// ============================================================================

export type RendererMap = Record<string, React.ComponentType<{ value: unknown; [key: string]: unknown }>>

const RendererRegistryContext = React.createContext<RendererMap>({})

export interface RendererRegistryProviderProps {
    children: React.ReactNode
    renderers: RendererMap
}

/**
 * Renderer Registry Provider
 * 
 * Provides custom renderers for GenUI systems.
 */
export function RendererRegistryProvider({ children, renderers }: RendererRegistryProviderProps) {
    const parentRenderers = React.useContext(RendererRegistryContext)

    const mergedRenderers = React.useMemo(
        () => ({ ...parentRenderers, ...renderers }),
        [parentRenderers, renderers]
    )

    return (
        <RendererRegistryContext.Provider value={mergedRenderers}>
            {children}
        </RendererRegistryContext.Provider>
    )
}

/**
 * Hook to access renderer registry
 */
export function useRendererRegistry(): RendererMap {
    return React.useContext(RendererRegistryContext)
}

/**
 * Hook to get a specific renderer
 */
export function useRenderer<T extends React.ComponentType<{ value: unknown }>>(
    type: string
): T | undefined {
    const registry = useRendererRegistry()
    return registry[type] as T | undefined
}

// ============================================================================
// Action Registry Context
// ============================================================================

export interface ActionDefinition {
    id: string
    label: string
    description?: string
    icon?: React.ReactNode
    intent?: 'default' | 'primary' | 'danger' | 'warning'
    disabled?: boolean
    hidden?: boolean
    shortcut?: string
    run: () => void | Promise<void>
}

export type ActionMap = Record<string, ActionDefinition>

const ActionRegistryContext = React.createContext<ActionMap>({})

export interface ActionRegistryProviderProps {
    children: React.ReactNode
    actions: ActionMap
}

/**
 * Action Registry Provider
 * 
 * Provides action definitions for GenUI systems.
 */
export function ActionRegistryProvider({ children, actions }: ActionRegistryProviderProps) {
    const parentActions = React.useContext(ActionRegistryContext)

    const mergedActions = React.useMemo(
        () => ({ ...parentActions, ...actions }),
        [parentActions, actions]
    )

    return (
        <ActionRegistryContext.Provider value={mergedActions}>
            {children}
        </ActionRegistryContext.Provider>
    )
}

/**
 * Hook to access action registry
 */
export function useActionRegistry(): ActionMap {
    return React.useContext(ActionRegistryContext)
}

/**
 * Hook to get a specific action
 */
export function useAction(id: string): ActionDefinition | undefined {
    const registry = useActionRegistry()
    return registry[id]
}

// ============================================================================
// Selection Context
// ============================================================================

export interface SelectionContextValue<T = string | number> {
    mode: 'none' | 'single' | 'multiple'
    selected: Set<T>
    onSelect: (id: T) => void
    onDeselect: (id: T) => void
    onToggle: (id: T) => void
    onSelectAll: () => void
    onDeselectAll: () => void
}

const SelectionContext = React.createContext<SelectionContextValue | null>(null)

export interface SelectionProviderProps<T = string | number> {
    children: React.ReactNode
    mode?: 'none' | 'single' | 'multiple'
    selected?: Set<T>
    onSelectionChange?: (selected: Set<T>) => void
    allIds?: T[]
}

/**
 * Selection Provider
 * 
 * Provides selection state for lists and tables.
 */
export function SelectionProvider<T extends string | number = string>({
    children,
    mode = 'none',
    selected: controlledSelected,
    onSelectionChange,
    allIds = [],
}: SelectionProviderProps<T>) {
    const [internalSelected, setInternalSelected] = React.useState<Set<T>>(new Set())

    const selected = controlledSelected ?? internalSelected
    const setSelected = onSelectionChange ?? setInternalSelected

    const value: SelectionContextValue<T> = React.useMemo(
        () => ({
            mode,
            selected,
            onSelect: (id: T) => {
                if (mode === 'none') return
                if (mode === 'single') {
                    setSelected(new Set([id]))
                } else {
                    const next = new Set(selected)
                    next.add(id)
                    setSelected(next)
                }
            },
            onDeselect: (id: T) => {
                const next = new Set(selected)
                next.delete(id)
                setSelected(next)
            },
            onToggle: (id: T) => {
                if (mode === 'none') return
                if (selected.has(id)) {
                    const next = new Set(selected)
                    next.delete(id)
                    setSelected(next)
                } else if (mode === 'single') {
                    setSelected(new Set([id]))
                } else {
                    const next = new Set(selected)
                    next.add(id)
                    setSelected(next)
                }
            },
            onSelectAll: () => {
                if (mode !== 'multiple') return
                setSelected(new Set(allIds))
            },
            onDeselectAll: () => {
                setSelected(new Set())
            },
        }),
        [mode, selected, setSelected, allIds]
    )

    return (
        <SelectionContext.Provider value={value as SelectionContextValue}>
            {children}
        </SelectionContext.Provider>
    )
}

/**
 * Hook to access selection context
 */
export function useSelection<T = string | number>(): SelectionContextValue<T> | null {
    return React.useContext(SelectionContext) as SelectionContextValue<T> | null
}

// ============================================================================
// Focus Management Context
// ============================================================================

export interface FocusContextValue {
    focusedId: string | null
    setFocusedId: (id: string | null) => void
    registerFocusable: (id: string, ref: React.RefObject<HTMLElement>) => void
    unregisterFocusable: (id: string) => void
    focusNext: () => void
    focusPrev: () => void
    focusFirst: () => void
    focusLast: () => void
}

const FocusContext = React.createContext<FocusContextValue | null>(null)

export interface FocusProviderProps {
    children: React.ReactNode
    loop?: boolean
    orientation?: 'horizontal' | 'vertical' | 'both'
}

/**
 * Focus Provider
 * 
 * Manages focus for keyboard navigation.
 */
export function FocusProvider({
    children,
    loop = true,
}: FocusProviderProps) {
    const [focusedId, setFocusedId] = React.useState<string | null>(null)
    const focusableRefs = React.useRef<Map<string, React.RefObject<HTMLElement>>>(new Map())
    const orderedIds = React.useRef<string[]>([])

    const value: FocusContextValue = React.useMemo(
        () => ({
            focusedId,
            setFocusedId,
            registerFocusable: (id: string, ref: React.RefObject<HTMLElement>) => {
                focusableRefs.current.set(id, ref)
                if (!orderedIds.current.includes(id)) {
                    orderedIds.current.push(id)
                }
            },
            unregisterFocusable: (id: string) => {
                focusableRefs.current.delete(id)
                orderedIds.current = orderedIds.current.filter((i) => i !== id)
            },
            focusNext: () => {
                const ids = orderedIds.current
                if (ids.length === 0) return
                
                const currentIndex = focusedId ? ids.indexOf(focusedId) : -1
                let nextIndex = currentIndex + 1

                if (nextIndex >= ids.length) {
                    nextIndex = loop ? 0 : ids.length - 1
                }

                const nextId = ids[nextIndex]
                const ref = focusableRefs.current.get(nextId)
                ref?.current?.focus()
                setFocusedId(nextId)
            },
            focusPrev: () => {
                const ids = orderedIds.current
                if (ids.length === 0) return

                const currentIndex = focusedId ? ids.indexOf(focusedId) : ids.length
                let prevIndex = currentIndex - 1

                if (prevIndex < 0) {
                    prevIndex = loop ? ids.length - 1 : 0
                }

                const prevId = ids[prevIndex]
                const ref = focusableRefs.current.get(prevId)
                ref?.current?.focus()
                setFocusedId(prevId)
            },
            focusFirst: () => {
                const ids = orderedIds.current
                if (ids.length === 0) return

                const firstId = ids[0]
                const ref = focusableRefs.current.get(firstId)
                ref?.current?.focus()
                setFocusedId(firstId)
            },
            focusLast: () => {
                const ids = orderedIds.current
                if (ids.length === 0) return

                const lastId = ids[ids.length - 1]
                const ref = focusableRefs.current.get(lastId)
                ref?.current?.focus()
                setFocusedId(lastId)
            },
        }),
        [focusedId, loop]
    )

    return (
        <FocusContext.Provider value={value}>
            {children}
        </FocusContext.Provider>
    )
}

/**
 * Hook to access focus context
 */
export function useFocusContext(): FocusContextValue | null {
    return React.useContext(FocusContext)
}
