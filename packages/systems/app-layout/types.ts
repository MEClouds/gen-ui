/**
 * GenUI Layout Types
 * 
 * Type definitions for the AppLayout system.
 */

import type { ResponsiveValue } from '../core/types'

// ============================================================================
// Layout Configuration
// ============================================================================

/**
 * Sidebar position
 */
export type SidebarPosition = 'left' | 'right'

/**
 * Sidebar state
 */
export type SidebarState = 'expanded' | 'collapsed' | 'hidden'

/**
 * Header variant
 */
export type HeaderVariant = 'default' | 'sticky' | 'fixed'

// ============================================================================
// AppLayout Props
// ============================================================================

/**
 * AppLayout props
 */
export interface AppLayoutProps {
    /**
     * Children (should include AppLayout.* components)
     */
    children: React.ReactNode

    /**
     * Sidebar position
     */
    sidebarPosition?: SidebarPosition

    /**
     * Initial sidebar state
     */
    defaultSidebarState?: SidebarState

    /**
     * Controlled sidebar state
     */
    sidebarState?: SidebarState

    /**
     * Sidebar state change handler
     */
    onSidebarStateChange?: (state: SidebarState) => void

    /**
     * Sidebar width when expanded
     */
    sidebarWidth?: string

    /**
     * Sidebar width when collapsed
     */
    sidebarCollapsedWidth?: string

    /**
     * Breakpoint to auto-collapse sidebar
     */
    collapseBreakpoint?: 'sm' | 'md' | 'lg' | 'xl'

    /**
     * Header variant
     */
    headerVariant?: HeaderVariant

    /**
     * Header height
     */
    headerHeight?: string

    /**
     * Custom class name
     */
    className?: string
}

/**
 * AppLayout.Header props
 */
export interface AppLayoutHeaderProps {
    /**
     * Header content
     */
    children: React.ReactNode

    /**
     * Custom class name
     */
    className?: string

    /**
     * Show border
     */
    bordered?: boolean
}

/**
 * AppLayout.Sidebar props
 */
export interface AppLayoutSidebarProps {
    /**
     * Sidebar content
     */
    children: React.ReactNode

    /**
     * Custom class name
     */
    className?: string

    /**
     * Show border
     */
    bordered?: boolean

    /**
     * Header content (sticky at top of sidebar)
     */
    header?: React.ReactNode

    /**
     * Footer content (sticky at bottom of sidebar)
     */
    footer?: React.ReactNode
}

/**
 * AppLayout.Main props
 */
export interface AppLayoutMainProps {
    /**
     * Main content
     */
    children: React.ReactNode

    /**
     * Custom class name
     */
    className?: string

    /**
     * Padding
     */
    padding?: ResponsiveValue<'none' | 'sm' | 'md' | 'lg' | 'xl'>

    /**
     * Max width constraint
     */
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' | 'none'

    /**
     * Center content horizontally
     */
    centered?: boolean
}

/**
 * AppLayout.Footer props
 */
export interface AppLayoutFooterProps {
    /**
     * Footer content
     */
    children: React.ReactNode

    /**
     * Custom class name
     */
    className?: string

    /**
     * Show border
     */
    bordered?: boolean
}

// ============================================================================
// Layout Context
// ============================================================================

/**
 * Layout context value
 */
export interface LayoutContextValue {
    /**
     * Current sidebar state
     */
    sidebarState: SidebarState

    /**
     * Set sidebar state
     */
    setSidebarState: (state: SidebarState) => void

    /**
     * Toggle sidebar
     */
    toggleSidebar: () => void

    /**
     * Sidebar position
     */
    sidebarPosition: SidebarPosition

    /**
     * Sidebar width
     */
    sidebarWidth: string

    /**
     * Sidebar collapsed width
     */
    sidebarCollapsedWidth: string

    /**
     * Header variant
     */
    headerVariant: HeaderVariant

    /**
     * Header height
     */
    headerHeight: string

    /**
     * Is mobile view
     */
    isMobile: boolean
}

// ============================================================================
// Navigation Types
// ============================================================================

/**
 * Navigation item
 */
export interface NavItem {
    /**
     * Item ID
     */
    id: string

    /**
     * Display label
     */
    label: string

    /**
     * Icon
     */
    icon?: React.ReactNode

    /**
     * Link href
     */
    href?: string

    /**
     * Click handler
     */
    onClick?: () => void

    /**
     * Is active
     */
    active?: boolean

    /**
     * Badge content
     */
    badge?: React.ReactNode

    /**
     * Disabled state
     */
    disabled?: boolean

    /**
     * Child items
     */
    children?: NavItem[]
}

/**
 * Navigation group
 */
export interface NavGroup {
    /**
     * Group ID
     */
    id: string

    /**
     * Group label
     */
    label?: string

    /**
     * Items in group
     */
    items: NavItem[]

    /**
     * Collapsible
     */
    collapsible?: boolean

    /**
     * Default collapsed
     */
    defaultCollapsed?: boolean
}
