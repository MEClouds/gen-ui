/**
 * GenUI AppLayout
 * 
 * Responsive dashboard layout system with sidebar, header, and main content.
 * Keyboard-aware, action-system integrated, and mobile-friendly.
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Menu, PanelLeftClose, PanelLeft } from 'lucide-react'
import { useBreakpointMatch } from '../core/hooks'
import type {
    AppLayoutProps,
    AppLayoutHeaderProps,
    AppLayoutSidebarProps,
    AppLayoutMainProps,
    AppLayoutFooterProps,
    LayoutContextValue,
    SidebarState,
} from './types'

// ============================================================================
// Layout Context
// ============================================================================

const LayoutContext = React.createContext<LayoutContextValue | null>(null)

/**
 * Hook to access layout context
 */
export function useLayout(): LayoutContextValue {
    const context = React.useContext(LayoutContext)
    if (!context) {
        throw new Error('useLayout must be used within an AppLayout')
    }
    return context
}

// ============================================================================
// AppLayout Component
// ============================================================================

/**
 * AppLayout
 * 
 * A responsive dashboard layout with sidebar, header, and main content.
 * 
 * @example
 * ```tsx
 * <AppLayout>
 *   <AppLayout.Header>
 *     <Logo />
 *     <UserMenu />
 *   </AppLayout.Header>
 *   <AppLayout.Sidebar>
 *     <Navigation />
 *   </AppLayout.Sidebar>
 *   <AppLayout.Main>
 *     <Content />
 *   </AppLayout.Main>
 * </AppLayout>
 * ```
 */
export function AppLayout({
    children,
    sidebarPosition = 'left',
    defaultSidebarState = 'expanded',
    sidebarState: controlledSidebarState,
    onSidebarStateChange,
    sidebarWidth = '280px',
    sidebarCollapsedWidth = '64px',
    collapseBreakpoint = 'lg',
    headerVariant = 'sticky',
    headerHeight = '64px',
    className,
}: AppLayoutProps) {
    const [internalSidebarState, setInternalSidebarState] = React.useState<SidebarState>(defaultSidebarState)
    const isMobile = !useBreakpointMatch(collapseBreakpoint)

    // Use controlled or internal state
    const sidebarState = controlledSidebarState ?? internalSidebarState
    const setSidebarState = (state: SidebarState) => {
        if (onSidebarStateChange) {
            onSidebarStateChange(state)
        } else {
            setInternalSidebarState(state)
        }
    }

    // Auto-collapse on mobile
    React.useEffect(() => {
        if (isMobile && sidebarState === 'expanded') {
            setSidebarState('hidden')
        }
    }, [isMobile])

    const toggleSidebar = () => {
        if (sidebarState === 'expanded') {
            setSidebarState('collapsed')
        } else if (sidebarState === 'collapsed') {
            setSidebarState('expanded')
        } else {
            setSidebarState('expanded')
        }
    }

    const contextValue: LayoutContextValue = {
        sidebarState,
        setSidebarState,
        toggleSidebar,
        sidebarPosition,
        sidebarWidth,
        sidebarCollapsedWidth,
        headerVariant,
        headerHeight,
        isMobile,
    }

    // Extract children by type
    const header = React.Children.toArray(children).find(
        (child) => React.isValidElement(child) && child.type === AppLayoutHeader
    )
    const sidebar = React.Children.toArray(children).find(
        (child) => React.isValidElement(child) && child.type === AppLayoutSidebar
    )
    const main = React.Children.toArray(children).find(
        (child) => React.isValidElement(child) && child.type === AppLayoutMain
    )
    const footer = React.Children.toArray(children).find(
        (child) => React.isValidElement(child) && child.type === AppLayoutFooter
    )

    // Calculate sidebar width
    const currentSidebarWidth = sidebarState === 'expanded'
        ? sidebarWidth
        : sidebarState === 'collapsed'
            ? sidebarCollapsedWidth
            : '0px'

    return (
        <LayoutContext.Provider value={contextValue}>
            <div
                className={cn(
                    'min-h-screen flex flex-col bg-background',
                    className
                )}
                style={{
                    '--sidebar-width': currentSidebarWidth,
                    '--header-height': headerHeight,
                } as React.CSSProperties}
            >
                {/* Header */}
                {header}

                {/* Body */}
                <div className="flex flex-1">
                    {/* Sidebar - Desktop */}
                    {!isMobile && sidebar && sidebarState !== 'hidden' && (
                        <aside
                            className={cn(
                                'shrink-0 transition-[width] duration-300',
                                sidebarPosition === 'right' && 'order-2'
                            )}
                            style={{ width: currentSidebarWidth }}
                        >
                            {sidebar}
                        </aside>
                    )}

                    {/* Sidebar - Mobile (Sheet) */}
                    {isMobile && sidebar && (
                        <Sheet
                            open={sidebarState === 'expanded'}
                            onOpenChange={(open) => setSidebarState(open ? 'expanded' : 'hidden')}
                        >
                            <SheetContent
                                side={sidebarPosition}
                                className="p-0 w-[280px]"
                            >
                                {sidebar}
                            </SheetContent>
                        </Sheet>
                    )}

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col min-w-0">
                        {main}
                        {footer}
                    </div>
                </div>
            </div>
        </LayoutContext.Provider>
    )
}

// ============================================================================
// AppLayout.Header Component
// ============================================================================

function AppLayoutHeader({
    children,
    className,
    bordered = true,
}: AppLayoutHeaderProps) {
    const { headerVariant, headerHeight, isMobile, toggleSidebar, sidebarState } = useLayout()

    return (
        <header
            className={cn(
                'flex items-center gap-4 px-4 bg-background z-40',
                headerVariant === 'sticky' && 'sticky top-0',
                headerVariant === 'fixed' && 'fixed top-0 left-0 right-0',
                bordered && 'border-b',
                className
            )}
            style={{ height: headerHeight }}
        >
            {/* Mobile menu button */}
            {isMobile && (
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleSidebar}
                    className="shrink-0"
                >
                    <Menu className="size-5" />
                    <span className="sr-only">Toggle menu</span>
                </Button>
            )}

            {/* Desktop sidebar toggle */}
            {!isMobile && (
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleSidebar}
                    className="shrink-0"
                >
                    {sidebarState === 'expanded' ? (
                        <PanelLeftClose className="size-5" />
                    ) : (
                        <PanelLeft className="size-5" />
                    )}
                    <span className="sr-only">Toggle sidebar</span>
                </Button>
            )}

            {children}
        </header>
    )
}

// ============================================================================
// AppLayout.Sidebar Component
// ============================================================================

function AppLayoutSidebar({
    children,
    className,
    bordered = true,
    header,
    footer,
}: AppLayoutSidebarProps) {
    const { sidebarState, sidebarPosition } = useLayout()
    const isCollapsed = sidebarState === 'collapsed'

    return (
        <div
            className={cn(
                'h-full flex flex-col bg-sidebar text-sidebar-foreground',
                bordered && sidebarPosition === 'left' && 'border-r',
                bordered && sidebarPosition === 'right' && 'border-l',
                className
            )}
        >
            {/* Sidebar Header */}
            {header && (
                <div className={cn('shrink-0 p-4', isCollapsed && 'px-2')}>
                    {header}
                </div>
            )}

            {/* Sidebar Content */}
            <ScrollArea className="flex-1">
                <div className={cn('p-4', isCollapsed && 'px-2')}>
                    {children}
                </div>
            </ScrollArea>

            {/* Sidebar Footer */}
            {footer && (
                <div className={cn('shrink-0 p-4 border-t', isCollapsed && 'px-2')}>
                    {footer}
                </div>
            )}
        </div>
    )
}

// ============================================================================
// AppLayout.Main Component
// ============================================================================

function AppLayoutMain({
    children,
    className,
    padding = 'md',
    maxWidth = 'none',
    centered = false,
}: AppLayoutMainProps) {
    const paddingClasses = {
        none: 'p-0',
        sm: 'p-2 sm:p-4',
        md: 'p-4 sm:p-6',
        lg: 'p-6 sm:p-8',
        xl: 'p-8 sm:p-12',
    }

    const maxWidthClasses = {
        sm: 'max-w-screen-sm',
        md: 'max-w-screen-md',
        lg: 'max-w-screen-lg',
        xl: 'max-w-screen-xl',
        '2xl': 'max-w-screen-2xl',
        full: 'max-w-full',
        none: '',
    }

    const resolvedPadding = typeof padding === 'string' ? padding : 'md'

    return (
        <main
            className={cn(
                'flex-1',
                paddingClasses[resolvedPadding],
                className
            )}
        >
            <div
                className={cn(
                    maxWidthClasses[maxWidth],
                    centered && 'mx-auto'
                )}
            >
                {children}
            </div>
        </main>
    )
}

// ============================================================================
// AppLayout.Footer Component
// ============================================================================

function AppLayoutFooter({
    children,
    className,
    bordered = true,
}: AppLayoutFooterProps) {
    return (
        <footer
            className={cn(
                'shrink-0 px-4 py-3',
                bordered && 'border-t',
                className
            )}
        >
            {children}
        </footer>
    )
}

// ============================================================================
// Compound Component Pattern
// ============================================================================

AppLayout.Header = AppLayoutHeader
AppLayout.Sidebar = AppLayoutSidebar
AppLayout.Main = AppLayoutMain
AppLayout.Footer = AppLayoutFooter

// ============================================================================
// Exports
// ============================================================================

export type {
    AppLayoutProps,
    AppLayoutHeaderProps,
    AppLayoutSidebarProps,
    AppLayoutMainProps,
    AppLayoutFooterProps,
    LayoutContextValue,
}
