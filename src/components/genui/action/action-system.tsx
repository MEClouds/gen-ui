/**
 * GenUI Action System
 * 
 * Intent-based action system that decouples actions from UI.
 * Same action can render as button, menu item, or command palette entry.
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import { MoreHorizontal, Loader2 } from 'lucide-react'
import type {
    ActionDef,
    ActionButtonProps,
    ActionMenuProps,
    ActionBarProps,
    ActionContextValue,
} from './types'

// ============================================================================
// Action Context
// ============================================================================

const ActionContext = React.createContext<ActionContextValue | null>(null)

export interface ActionProviderProps {
    children: React.ReactNode
    actions: ActionDef[]
}

/**
 * ActionProvider
 * 
 * Provides action context for executing and accessing actions.
 */
export function ActionProvider({ children, actions }: ActionProviderProps) {
    const [executingId, setExecutingId] = React.useState<string | null>(null)

    const execute = React.useCallback(
        async (actionId: string) => {
            const action = actions.find((a) => a.id === actionId)
            if (!action) {
                console.warn(`Action not found: ${actionId}`)
                return
            }

            const isDisabled = typeof action.disabled === 'function'
                ? action.disabled()
                : action.disabled

            if (isDisabled) return

            setExecutingId(actionId)
            try {
                await action.run()
            } finally {
                setExecutingId(null)
            }
        },
        [actions]
    )

    const getAction = React.useCallback(
        (actionId: string) => actions.find((a) => a.id === actionId),
        [actions]
    )

    const value: ActionContextValue = {
        execute,
        getAction,
        actions,
        executingId,
    }

    return (
        <ActionContext.Provider value={value}>
            {children}
        </ActionContext.Provider>
    )
}

/**
 * Hook to access action context
 */
export function useActions(): ActionContextValue {
    const context = React.useContext(ActionContext)
    if (!context) {
        throw new Error('useActions must be used within an ActionProvider')
    }
    return context
}

// ============================================================================
// Action Helpers
// ============================================================================

/**
 * Define an action with type safety
 */
export function defineAction(action: ActionDef): ActionDef {
    return action
}

/**
 * Check if action is visible
 */
function isActionVisible(action: ActionDef): boolean {
    if (typeof action.hidden === 'function') {
        return !action.hidden()
    }
    return !action.hidden
}

/**
 * Check if action is disabled
 */
function isActionDisabled(action: ActionDef): boolean {
    if (typeof action.disabled === 'function') {
        return action.disabled()
    }
    return action.disabled ?? false
}

/**
 * Get button variant from intent
 */
function getVariantFromIntent(intent?: string): 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' {
    switch (intent) {
        case 'danger':
            return 'destructive'
        case 'primary':
            return 'default'
        case 'secondary':
            return 'secondary'
        default:
            return 'outline'
    }
}

// ============================================================================
// ActionButton Component
// ============================================================================

/**
 * ActionButton
 * 
 * Renders an action as a button.
 */
export function ActionButton({
    action,
    variant,
    size = 'default',
    showLabel = true,
    showIcon = true,
    className,
}: ActionButtonProps) {
    const [isConfirming, setIsConfirming] = React.useState(false)
    const [isLoading, setIsLoading] = React.useState(false)

    if (!isActionVisible(action)) {
        return null
    }

    const disabled = isActionDisabled(action) || isLoading || action.loading
    const buttonVariant = variant ?? getVariantFromIntent(action.intent)

    const handleClick = async () => {
        if (action.confirm) {
            setIsConfirming(true)
            return
        }

        setIsLoading(true)
        try {
            await action.run()
        } finally {
            setIsLoading(false)
        }
    }

    const handleConfirm = async () => {
        setIsConfirming(false)
        setIsLoading(true)
        try {
            await action.run()
        } finally {
            setIsLoading(false)
        }
    }

    const button = (
        <Button
            variant={buttonVariant}
            size={size}
            disabled={disabled}
            onClick={handleClick}
            className={className}
        >
            {(isLoading || action.loading) && (
                <Loader2 className="size-4 animate-spin" />
            )}
            {showIcon && action.icon && !isLoading && !action.loading && action.icon}
            {showLabel && action.label}
        </Button>
    )

    return (
        <>
            {action.description ? (
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>{button}</TooltipTrigger>
                        <TooltipContent>
                            <p>{action.description}</p>
                            {action.shortcut && (
                                <p className="text-xs text-muted-foreground mt-1">
                                    {action.shortcut}
                                </p>
                            )}
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            ) : (
                button
            )}

            {action.confirm && (
                <AlertDialog open={isConfirming} onOpenChange={setIsConfirming}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>{action.confirm.title}</AlertDialogTitle>
                            {action.confirm.description && (
                                <AlertDialogDescription>
                                    {action.confirm.description}
                                </AlertDialogDescription>
                            )}
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>
                                {action.confirm.cancelLabel ?? 'Cancel'}
                            </AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleConfirm}
                                className={cn(
                                    action.confirm.destructive &&
                                    'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                                )}
                            >
                                {action.confirm.confirmLabel ?? 'Confirm'}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
        </>
    )
}

// ============================================================================
// ActionMenu Component
// ============================================================================

/**
 * ActionMenu
 * 
 * Renders actions as a dropdown menu.
 */
export function ActionMenu({
    actions,
    trigger,
    align = 'end',
    side = 'bottom',
    className,
}: ActionMenuProps) {
    const [confirmingAction, setConfirmingAction] = React.useState<ActionDef | null>(null)
    const [loadingId, setLoadingId] = React.useState<string | null>(null)

    const visibleActions = actions.filter(isActionVisible)

    if (visibleActions.length === 0) {
        return null
    }

    // Group actions
    const groups = new Map<string | undefined, ActionDef[]>()
    for (const action of visibleActions) {
        const group = action.group
        if (!groups.has(group)) {
            groups.set(group, [])
        }
        groups.get(group)!.push(action)
    }

    // Sort actions within groups
    for (const groupActions of groups.values()) {
        groupActions.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    }

    const handleActionClick = async (action: ActionDef) => {
        if (action.confirm) {
            setConfirmingAction(action)
            return
        }

        setLoadingId(action.id)
        try {
            await action.run()
        } finally {
            setLoadingId(null)
        }
    }

    const handleConfirm = async () => {
        if (!confirmingAction) return

        setConfirmingAction(null)
        setLoadingId(confirmingAction.id)
        try {
            await confirmingAction.run()
        } finally {
            setLoadingId(null)
        }
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    {trigger ?? (
                        <Button variant="ghost" size="icon" className={className}>
                            <MoreHorizontal className="size-4" />
                            <span className="sr-only">Open menu</span>
                        </Button>
                    )}
                </DropdownMenuTrigger>
                <DropdownMenuContent align={align} side={side}>
                    {Array.from(groups.entries()).map(([groupId, groupActions], groupIndex) => (
                        <React.Fragment key={groupId ?? 'default'}>
                            {groupIndex > 0 && <DropdownMenuSeparator />}
                            {groupActions.map((action) => {
                                const disabled = isActionDisabled(action) || loadingId === action.id
                                const isLoading = loadingId === action.id || action.loading

                                return (
                                    <DropdownMenuItem
                                        key={action.id}
                                        disabled={disabled}
                                        onClick={() => handleActionClick(action)}
                                        className={cn(
                                            action.intent === 'danger' && 'text-destructive focus:text-destructive'
                                        )}
                                    >
                                        {isLoading ? (
                                            <Loader2 className="size-4 animate-spin" />
                                        ) : (
                                            action.icon
                                        )}
                                        <span>{action.label}</span>
                                        {action.shortcut && (
                                            <span className="ml-auto text-xs text-muted-foreground">
                                                {action.shortcut}
                                            </span>
                                        )}
                                    </DropdownMenuItem>
                                )
                            })}
                        </React.Fragment>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            {confirmingAction?.confirm && (
                <AlertDialog
                    open={!!confirmingAction}
                    onOpenChange={(open) => !open && setConfirmingAction(null)}
                >
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>{confirmingAction.confirm.title}</AlertDialogTitle>
                            {confirmingAction.confirm.description && (
                                <AlertDialogDescription>
                                    {confirmingAction.confirm.description}
                                </AlertDialogDescription>
                            )}
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>
                                {confirmingAction.confirm.cancelLabel ?? 'Cancel'}
                            </AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleConfirm}
                                className={cn(
                                    confirmingAction.confirm.destructive &&
                                    'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                                )}
                            >
                                {confirmingAction.confirm.confirmLabel ?? 'Confirm'}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
        </>
    )
}

// ============================================================================
// ActionBar Component
// ============================================================================

/**
 * ActionBar
 * 
 * Renders actions as a toolbar with overflow menu.
 */
export function ActionBar({
    actions,
    maxVisible = 3,
    align = 'end',
    gap = 'sm',
    className,
}: ActionBarProps) {
    const visibleActions = actions.filter(isActionVisible)

    if (visibleActions.length === 0) {
        return null
    }

    // Sort by order
    const sortedActions = [...visibleActions].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

    // Split into visible and overflow
    const primaryActions = sortedActions.slice(0, maxVisible)
    const overflowActions = sortedActions.slice(maxVisible)

    const gapClasses = {
        sm: 'gap-1',
        md: 'gap-2',
        lg: 'gap-3',
    }

    const alignClasses = {
        start: 'justify-start',
        center: 'justify-center',
        end: 'justify-end',
    }

    return (
        <div className={cn('flex items-center', gapClasses[gap], alignClasses[align], className)}>
            {primaryActions.map((action) => (
                <ActionButton
                    key={action.id}
                    action={action}
                    size="sm"
                    showLabel={primaryActions.length <= 2}
                />
            ))}

            {overflowActions.length > 0 && (
                <ActionMenu actions={overflowActions} />
            )}
        </div>
    )
}

// ============================================================================
// Exports
// ============================================================================

export type {
    ActionDef,
    ActionButtonProps,
    ActionMenuProps,
    ActionBarProps,
    ActionContextValue,
}
