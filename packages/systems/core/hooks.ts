/**
 * GenUI Core Hooks
 * 
 * Shared hooks for GenUI systems.
 * Provides utilities for responsive values, motion, accessibility, and more.
 */

import * as React from 'react'
import type {
    ResponsiveValue,
    Breakpoint,
    SpacingToken,
    MotionDuration,
    MotionEasing,
    AsyncResult,
    AsyncState,
    PaginationControls,
    SelectionState,
    SortState,
    SortDirection,
} from './types'

// ============================================================================
// Responsive Hooks
// ============================================================================

const breakpointValues: Record<Breakpoint, number> = {
    base: 0,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
}

/**
 * Hook to get current breakpoint
 */
export function useBreakpoint(): Breakpoint {
    const [breakpoint, setBreakpoint] = React.useState<Breakpoint>('base')

    React.useEffect(() => {
        const updateBreakpoint = () => {
            const width = window.innerWidth
            let current: Breakpoint = 'base'

            for (const [bp, value] of Object.entries(breakpointValues) as [Breakpoint, number][]) {
                if (width >= value) {
                    current = bp
                }
            }

            setBreakpoint(current)
        }

        updateBreakpoint()
        window.addEventListener('resize', updateBreakpoint)
        return () => window.removeEventListener('resize', updateBreakpoint)
    }, [])

    return breakpoint
}

/**
 * Hook to resolve responsive value to current breakpoint
 */
export function useResponsiveValue<T>(value: ResponsiveValue<T>, fallback: T): T {
    const breakpoint = useBreakpoint()

    return React.useMemo(() => {
        if (typeof value !== 'object' || value === null) {
            return value as T
        }

        const responsiveValue = value as Partial<Record<Breakpoint, T>>
        const breakpoints: Breakpoint[] = ['base', 'sm', 'md', 'lg', 'xl', '2xl']
        const currentIndex = breakpoints.indexOf(breakpoint)

        // Find the closest defined value at or below current breakpoint
        for (let i = currentIndex; i >= 0; i--) {
            const bp = breakpoints[i]
            if (responsiveValue[bp] !== undefined) {
                return responsiveValue[bp] as T
            }
        }

        return fallback
    }, [value, breakpoint, fallback])
}

/**
 * Hook to check if current breakpoint matches or exceeds a target
 */
export function useBreakpointMatch(target: Breakpoint): boolean {
    const current = useBreakpoint()
    const breakpoints: Breakpoint[] = ['base', 'sm', 'md', 'lg', 'xl', '2xl']
    return breakpoints.indexOf(current) >= breakpoints.indexOf(target)
}

/**
 * Hook to detect if device is mobile (width < 768px)
 */
export function useIsMobile(breakpoint = 768): boolean {
    const [isMobile, setIsMobile] = React.useState<boolean>(false)

    React.useEffect(() => {
        const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
        
        const onChange = () => {
            setIsMobile(mql.matches)
        }

        setIsMobile(mql.matches)
        mql.addEventListener('change', onChange)
        return () => mql.removeEventListener('change', onChange)
    }, [breakpoint])

    return isMobile
}

// ============================================================================
// Spacing Hooks
// ============================================================================

const spacingValues: Record<SpacingToken, string> = {
    none: '0',
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
}

/**
 * Hook to resolve spacing token to CSS value
 */
export function useSpacing(token: SpacingToken): string {
    return spacingValues[token]
}

/**
 * Hook to resolve responsive spacing
 */
export function useResponsiveSpacing(value: ResponsiveValue<SpacingToken>): string {
    const resolved = useResponsiveValue(value, 'md')
    return spacingValues[resolved]
}

// ============================================================================
// Motion Hooks
// ============================================================================

const durationValues: Record<MotionDuration, number> = {
    instant: 0,
    fast: 150,
    normal: 300,
    slow: 500,
    slower: 700,
}

const easingValues: Record<MotionEasing, string> = {
    linear: 'linear',
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
}

/**
 * Hook to detect reduced motion preference
 */
export function useReducedMotion(): boolean {
    const [reducedMotion, setReducedMotion] = React.useState(false)

    React.useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        setReducedMotion(mediaQuery.matches)

        const handler = (event: MediaQueryListEvent) => {
            setReducedMotion(event.matches)
        }

        mediaQuery.addEventListener('change', handler)
        return () => mediaQuery.removeEventListener('change', handler)
    }, [])

    return reducedMotion
}

/**
 * Hook to get motion duration respecting reduced motion
 */
export function useMotionDuration(duration: MotionDuration): number {
    const reducedMotion = useReducedMotion()
    return reducedMotion ? 0 : durationValues[duration]
}

/**
 * Hook to get motion easing
 */
export function useMotionEasing(easing: MotionEasing): string {
    return easingValues[easing]
}

/**
 * Hook for presence animation state
 */
export function usePresence(
    isPresent: boolean,
    duration: MotionDuration = 'normal'
): { isVisible: boolean; isAnimating: boolean } {
    const [isVisible, setIsVisible] = React.useState(isPresent)
    const [isAnimating, setIsAnimating] = React.useState(false)
    const durationMs = useMotionDuration(duration)

    React.useEffect(() => {
        if (isPresent) {
            setIsVisible(true)
            setIsAnimating(true)
            const timer = setTimeout(() => setIsAnimating(false), durationMs)
            return () => clearTimeout(timer)
        } else {
            setIsAnimating(true)
            const timer = setTimeout(() => {
                setIsVisible(false)
                setIsAnimating(false)
            }, durationMs)
            return () => clearTimeout(timer)
        }
    }, [isPresent, durationMs])

    return { isVisible, isAnimating }
}

// ============================================================================
// Async State Hooks
// ============================================================================

/**
 * Hook to normalize various async state shapes into AsyncResult
 */
export function useAsyncState<T, E = Error>(
    state: Partial<{
        data?: T
        error?: E | null
        isLoading?: boolean
        isPending?: boolean
        isFetching?: boolean
        isSuccess?: boolean
        isError?: boolean
        status?: 'pending' | 'error' | 'success' | 'idle'
    }>
): AsyncResult<T, E> {
    return React.useMemo(() => {
        const isLoading = state.isLoading ?? state.isPending ?? state.isFetching ?? state.status === 'pending'
        const isError = state.isError || state.status === 'error' || !!state.error
        const isSuccess = state.isSuccess || state.status === 'success' || (!isLoading && !isError && state.data !== undefined)
        const isEmpty = isSuccess && (state.data === null || state.data === undefined || (Array.isArray(state.data) && state.data.length === 0))

        let asyncState: AsyncState = 'idle'
        if (isLoading) asyncState = 'loading'
        else if (isError) asyncState = 'error'
        else if (isSuccess) asyncState = 'success'

        return {
            state: asyncState,
            data: state.data,
            error: state.error ?? undefined,
            isLoading,
            isSuccess,
            isError,
            isEmpty,
        }
    }, [state])
}

// ============================================================================
// Pagination Hook
// ============================================================================

export interface UsePaginationOptions {
    initialPage?: number
    initialPageSize?: number
    total: number
}

/**
 * Hook for pagination state management
 */
export function usePagination({
    initialPage = 1,
    initialPageSize = 10,
    total,
}: UsePaginationOptions): PaginationControls {
    const [page, setPage] = React.useState(initialPage)
    const [pageSize, setPageSize] = React.useState(initialPageSize)

    const totalPages = Math.ceil(total / pageSize)
    const canNextPage = page < totalPages
    const canPrevPage = page > 1

    // Reset to page 1 if current page exceeds total pages
    React.useEffect(() => {
        if (page > totalPages && totalPages > 0) {
            setPage(1)
        }
    }, [page, totalPages])

    return {
        page,
        pageSize,
        total,
        totalPages,
        setPage,
        setPageSize,
        nextPage: () => canNextPage && setPage((p) => p + 1),
        prevPage: () => canPrevPage && setPage((p) => p - 1),
        firstPage: () => setPage(1),
        lastPage: () => setPage(totalPages),
        canNextPage,
        canPrevPage,
    }
}

// ============================================================================
// Selection Hook
// ============================================================================

export interface UseSelectionOptions<T> {
    mode?: 'none' | 'single' | 'multiple'
    initialSelected?: T[]
    allIds?: T[]
    onSelectionChange?: (selected: T[]) => void
}

/**
 * Hook for selection state management
 */
export function useSelectionState<T = string | number>({
    mode = 'none',
    initialSelected = [],
    allIds = [],
    onSelectionChange,
}: UseSelectionOptions<T> = {}): SelectionState<T> {
    const [selected, setSelected] = React.useState<Set<T>>(new Set(initialSelected))
    const allIdsRef = React.useRef<T[]>([])

    React.useEffect(() => {
        allIdsRef.current = allIds
    }, [allIds])

    const updateSelected = React.useCallback(
        (next: Set<T>) => {
            setSelected(next)
            onSelectionChange?.(Array.from(next))
        },
        [onSelectionChange]
    )

    return {
        selected,
        isSelected: (id: T) => selected.has(id),
        select: (id: T) => {
            if (mode === 'none') return
            if (mode === 'single') {
                updateSelected(new Set([id]))
            } else {
                const next = new Set(selected)
                next.add(id)
                updateSelected(next)
            }
        },
        deselect: (id: T) => {
            const next = new Set(selected)
            next.delete(id)
            updateSelected(next)
        },
        toggle: (id: T) => {
            if (mode === 'none') return
            if (selected.has(id)) {
                const next = new Set(selected)
                next.delete(id)
                updateSelected(next)
            } else if (mode === 'single') {
                updateSelected(new Set([id]))
            } else {
                const next = new Set(selected)
                next.add(id)
                updateSelected(next)
            }
        },
        selectAll: () => {
            if (mode !== 'multiple') return
            updateSelected(new Set(allIdsRef.current))
        },
        deselectAll: () => {
            updateSelected(new Set())
        },
        selectRange: (from: T, to: T) => {
            if (mode !== 'multiple') return
            const ids = allIdsRef.current
            const fromIndex = ids.indexOf(from)
            const toIndex = ids.indexOf(to)
            if (fromIndex === -1 || toIndex === -1) return

            const start = Math.min(fromIndex, toIndex)
            const end = Math.max(fromIndex, toIndex)
            const rangeIds = ids.slice(start, end + 1)

            const next = new Set(selected)
            rangeIds.forEach((id) => next.add(id))
            updateSelected(next)
        },
    }
}

// ============================================================================
// Sort Hook
// ============================================================================

export interface UseSortOptions<T extends string> {
    initialSort?: SortState<T>
    onSortChange?: (sort: SortState<T> | null) => void
}

/**
 * Hook for sort state management
 */
export function useSort<T extends string>({
    initialSort,
    onSortChange,
}: UseSortOptions<T> = {}): {
    sort: SortState<T> | null
    setSort: (column: T, direction?: SortDirection) => void
    toggleSort: (column: T) => void
    clearSort: () => void
    getSortDirection: (column: T) => SortDirection | null
} {
    const [sort, setSort] = React.useState<SortState<T> | null>(initialSort ?? null)

    const updateSort = React.useCallback(
        (next: SortState<T> | null) => {
            setSort(next)
            onSortChange?.(next)
        },
        [onSortChange]
    )

    return {
        sort,
        setSort: (column: T, direction: SortDirection = 'asc') => {
            updateSort({ column, direction })
        },
        toggleSort: (column: T) => {
            if (sort?.column === column) {
                if (sort.direction === 'asc') {
                    updateSort({ column, direction: 'desc' })
                } else {
                    updateSort(null)
                }
            } else {
                updateSort({ column, direction: 'asc' })
            }
        },
        clearSort: () => {
            updateSort(null)
        },
        getSortDirection: (column: T) => {
            return sort?.column === column ? sort.direction : null
        },
    }
}

// ============================================================================
// Keyboard Navigation Hook
// ============================================================================

export interface UseKeyboardNavigationOptions {
    orientation?: 'horizontal' | 'vertical' | 'both'
    loop?: boolean
    onNavigate?: (direction: 'next' | 'prev' | 'first' | 'last') => void
    onSelect?: () => void
    onEscape?: () => void
}

/**
 * Hook for keyboard navigation
 */
export function useKeyboardNavigation({
    orientation = 'vertical',
    loop = true,
    onNavigate,
    onSelect,
    onEscape,
}: UseKeyboardNavigationOptions = {}) {
    const handleKeyDown = React.useCallback(
        (event: React.KeyboardEvent) => {
            const { key } = event

            const isVertical = orientation === 'vertical' || orientation === 'both'
            const isHorizontal = orientation === 'horizontal' || orientation === 'both'

            switch (key) {
                case 'ArrowDown':
                    if (isVertical) {
                        event.preventDefault()
                        onNavigate?.('next')
                    }
                    break
                case 'ArrowUp':
                    if (isVertical) {
                        event.preventDefault()
                        onNavigate?.('prev')
                    }
                    break
                case 'ArrowRight':
                    if (isHorizontal) {
                        event.preventDefault()
                        onNavigate?.('next')
                    }
                    break
                case 'ArrowLeft':
                    if (isHorizontal) {
                        event.preventDefault()
                        onNavigate?.('prev')
                    }
                    break
                case 'Home':
                    event.preventDefault()
                    onNavigate?.('first')
                    break
                case 'End':
                    event.preventDefault()
                    onNavigate?.('last')
                    break
                case 'Enter':
                case ' ':
                    event.preventDefault()
                    onSelect?.()
                    break
                case 'Escape':
                    event.preventDefault()
                    onEscape?.()
                    break
            }
        },
        [orientation, onNavigate, onSelect, onEscape]
    )

    return { onKeyDown: handleKeyDown }
}

// ============================================================================
// Debounce Hook
// ============================================================================

/**
 * Hook for debounced value
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = React.useState(value)

    React.useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay)
        return () => clearTimeout(timer)
    }, [value, delay])

    return debouncedValue
}

/**
 * Hook for debounced callback
 */
export function useDebouncedCallback<T extends (...args: Parameters<T>) => ReturnType<T>>(
    callback: T,
    delay: number
): T {
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout>>(undefined)

    return React.useCallback(
        ((...args: Parameters<T>) => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }
            timeoutRef.current = setTimeout(() => callback(...args), delay)
        }) as T,
        [callback, delay]
    )
}

// ============================================================================
// Local Storage Hook
// ============================================================================

/**
 * Hook for persisted state in localStorage
 */
export function useLocalStorage<T>(
    key: string,
    initialValue: T
): [T, React.Dispatch<React.SetStateAction<T>>] {
    const [storedValue, setStoredValue] = React.useState<T>(() => {
        if (typeof window === 'undefined') {
            return initialValue
        }
        try {
            const item = window.localStorage.getItem(key)
            return item ? JSON.parse(item) : initialValue
        } catch {
            return initialValue
        }
    })

    const setValue: React.Dispatch<React.SetStateAction<T>> = React.useCallback(
        (value) => {
            try {
                const valueToStore = value instanceof Function ? value(storedValue) : value
                setStoredValue(valueToStore)
                if (typeof window !== 'undefined') {
                    window.localStorage.setItem(key, JSON.stringify(valueToStore))
                }
            } catch (error) {
                console.warn(`Error setting localStorage key "${key}":`, error)
            }
        },
        [key, storedValue]
    )

    return [storedValue, setValue]
}

// ============================================================================
// Click Outside Hook
// ============================================================================

/**
 * Hook to detect clicks outside an element
 */
export function useClickOutside<T extends HTMLElement>(
    callback: () => void
): React.RefObject<T | null> {
    const ref = React.useRef<T>(null)

    React.useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                callback()
            }
        }

        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [callback])

    return ref
}

// ============================================================================
// Previous Value Hook
// ============================================================================

/**
 * Hook to get previous value
 */
export function usePrevious<T>(value: T): T | undefined {
    const ref = React.useRef<T>(undefined)

    React.useEffect(() => {
        ref.current = value
    }, [value])

    return ref.current
}

// ============================================================================
// Mounted Hook
// ============================================================================

/**
 * Hook to check if component is mounted
 */
export function useMounted(): boolean {
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    return mounted
}

// ============================================================================
// ID Hook
// ============================================================================

/**
 * Hook to generate stable unique ID
 */
export function useStableId(prefix = 'genui'): string {
    const id = React.useId()
    return `${prefix}-${id}`
}
