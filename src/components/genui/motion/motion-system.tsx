/**
 * GenUI Motion System
 * 
 * Foundational motion primitives with reduced motion support.
 * CSS-first approach with optional JS enhancements.
 */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { useReducedMotion, useMotionDuration, useMotionEasing } from '../core/hooks'
import type {
    AnimatePresenceProps,
    TransitionProps,
    StaggerProps,
    AnimationPreset,
    AnimationConfig,
    MotionTokens,
} from './types'
import type { MotionDuration, MotionEasing } from '../core/types'

// ============================================================================
// Motion Context
// ============================================================================

interface MotionContextValue {
    reducedMotion: boolean
    tokens: MotionTokens
}

const defaultTokens: MotionTokens = {
    durations: {
        instant: 0,
        fast: 150,
        normal: 300,
        slow: 500,
        slower: 700,
    },
    easings: {
        linear: 'linear',
        ease: 'ease',
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        easeInOut: 'ease-in-out',
        spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    },
}

const MotionContext = React.createContext<MotionContextValue>({
    reducedMotion: false,
    tokens: defaultTokens,
})

export interface MotionProviderProps {
    children: React.ReactNode
    tokens?: Partial<MotionTokens>
    forceReducedMotion?: boolean
}

/**
 * MotionProvider
 * 
 * Provides motion configuration and reduced motion detection.
 */
export function MotionProvider({
    children,
    tokens,
    forceReducedMotion,
}: MotionProviderProps) {
    const systemReducedMotion = useReducedMotion()
    const reducedMotion = forceReducedMotion ?? systemReducedMotion

    const mergedTokens: MotionTokens = React.useMemo(
        () => ({
            durations: { ...defaultTokens.durations, ...tokens?.durations },
            easings: { ...defaultTokens.easings, ...tokens?.easings },
        }),
        [tokens]
    )

    return (
        <MotionContext.Provider value={{ reducedMotion, tokens: mergedTokens }}>
            {children}
        </MotionContext.Provider>
    )
}

/**
 * Hook to access motion context
 */
export function useMotion(): MotionContextValue {
    return React.useContext(MotionContext)
}

// ============================================================================
// Animation Presets
// ============================================================================

const animationPresets: Record<AnimationPreset, AnimationConfig> = {
    fadeIn: {
        keyframes: [
            { opacity: 0 },
            { opacity: 1 },
        ],
        options: { fill: 'forwards' },
    },
    fadeOut: {
        keyframes: [
            { opacity: 1 },
            { opacity: 0 },
        ],
        options: { fill: 'forwards' },
    },
    slideInUp: {
        keyframes: [
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
        ],
        options: { fill: 'forwards' },
    },
    slideInDown: {
        keyframes: [
            { opacity: 0, transform: 'translateY(-10px)' },
            { opacity: 1, transform: 'translateY(0)' },
        ],
        options: { fill: 'forwards' },
    },
    slideInLeft: {
        keyframes: [
            { opacity: 0, transform: 'translateX(-10px)' },
            { opacity: 1, transform: 'translateX(0)' },
        ],
        options: { fill: 'forwards' },
    },
    slideInRight: {
        keyframes: [
            { opacity: 0, transform: 'translateX(10px)' },
            { opacity: 1, transform: 'translateX(0)' },
        ],
        options: { fill: 'forwards' },
    },
    slideOutUp: {
        keyframes: [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(-10px)' },
        ],
        options: { fill: 'forwards' },
    },
    slideOutDown: {
        keyframes: [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(10px)' },
        ],
        options: { fill: 'forwards' },
    },
    slideOutLeft: {
        keyframes: [
            { opacity: 1, transform: 'translateX(0)' },
            { opacity: 0, transform: 'translateX(-10px)' },
        ],
        options: { fill: 'forwards' },
    },
    slideOutRight: {
        keyframes: [
            { opacity: 1, transform: 'translateX(0)' },
            { opacity: 0, transform: 'translateX(10px)' },
        ],
        options: { fill: 'forwards' },
    },
    scaleIn: {
        keyframes: [
            { opacity: 0, transform: 'scale(0.95)' },
            { opacity: 1, transform: 'scale(1)' },
        ],
        options: { fill: 'forwards' },
    },
    scaleOut: {
        keyframes: [
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0.95)' },
        ],
        options: { fill: 'forwards' },
    },
    spin: {
        keyframes: [
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(360deg)' },
        ],
        options: { iterations: Infinity },
    },
    pulse: {
        keyframes: [
            { opacity: 1 },
            { opacity: 0.5 },
            { opacity: 1 },
        ],
        options: { iterations: Infinity },
    },
    bounce: {
        keyframes: [
            { transform: 'translateY(0)' },
            { transform: 'translateY(-10px)' },
            { transform: 'translateY(0)' },
        ],
        options: { iterations: Infinity },
    },
}

/**
 * Get animation config from preset or custom config
 */
function getAnimationConfig(
    animation: AnimationPreset | AnimationConfig
): AnimationConfig {
    if (typeof animation === 'string') {
        return animationPresets[animation]
    }
    return animation
}

// ============================================================================
// AnimatePresence Component
// ============================================================================

/**
 * AnimatePresence
 * 
 * Animates children entering and exiting the DOM.
 */
export function AnimatePresence({
    present,
    children,
    enter = 'fadeIn',
    exit = 'fadeOut',
    duration = 'normal',
    easing = 'ease',
    onEnterComplete,
    onExitComplete,
}: AnimatePresenceProps) {
    const { reducedMotion, tokens } = useMotion()
    const [shouldRender, setShouldRender] = React.useState(present)
    const elementRef = React.useRef<HTMLDivElement>(null)
    const animationRef = React.useRef<Animation | null>(null)

    const durationMs = reducedMotion ? 0 : tokens.durations[duration]
    const easingValue = tokens.easings[easing]

    React.useEffect(() => {
        if (present) {
            setShouldRender(true)
        }
    }, [present])

    React.useEffect(() => {
        const element = elementRef.current
        if (!element) return

        // Cancel any running animation
        animationRef.current?.cancel()

        if (present) {
            // Enter animation
            const config = getAnimationConfig(enter)
            animationRef.current = element.animate(config.keyframes, {
                duration: durationMs,
                easing: easingValue,
                ...config.options,
            })

            animationRef.current.onfinish = () => {
                onEnterComplete?.()
            }
        } else if (shouldRender) {
            // Exit animation
            const config = getAnimationConfig(exit)
            animationRef.current = element.animate(config.keyframes, {
                duration: durationMs,
                easing: easingValue,
                ...config.options,
            })

            animationRef.current.onfinish = () => {
                setShouldRender(false)
                onExitComplete?.()
            }
        }

        return () => {
            animationRef.current?.cancel()
        }
    }, [present, shouldRender, enter, exit, durationMs, easingValue, onEnterComplete, onExitComplete])

    if (!shouldRender) {
        return null
    }

    return (
        <div ref={elementRef} style={{ opacity: present ? undefined : 0 }}>
            {children}
        </div>
    )
}

// ============================================================================
// Transition Component
// ============================================================================

/**
 * Transition
 * 
 * Applies CSS transitions to children.
 */
export function Transition({
    children,
    duration = 'normal',
    easing = 'ease',
    properties = ['all'],
    className,
}: TransitionProps) {
    const { reducedMotion, tokens } = useMotion()

    const durationMs = reducedMotion ? 0 : tokens.durations[duration]
    const easingValue = tokens.easings[easing]

    const style: React.CSSProperties = {
        transitionProperty: properties.join(', '),
        transitionDuration: `${durationMs}ms`,
        transitionTimingFunction: easingValue,
    }

    return (
        <div className={className} style={style}>
            {children}
        </div>
    )
}

// ============================================================================
// Stagger Component
// ============================================================================

/**
 * Stagger
 * 
 * Staggers animation of children with delay.
 */
export function Stagger({
    children,
    staggerDelay = 50,
    initialDelay = 0,
    animation = 'fadeIn',
    duration = 'normal',
    easing = 'ease',
    className,
}: StaggerProps) {
    const { reducedMotion, tokens } = useMotion()

    const durationMs = reducedMotion ? 0 : tokens.durations[duration]
    const easingValue = tokens.easings[easing]
    const config = getAnimationConfig(animation)

    const childArray = React.Children.toArray(children)

    return (
        <div className={className}>
            {childArray.map((child, index) => (
                <StaggerItem
                    key={index}
                    delay={reducedMotion ? 0 : initialDelay + index * staggerDelay}
                    duration={durationMs}
                    easing={easingValue}
                    keyframes={config.keyframes}
                    options={config.options}
                >
                    {child}
                </StaggerItem>
            ))}
        </div>
    )
}

interface StaggerItemProps {
    children: React.ReactNode
    delay: number
    duration: number
    easing: string
    keyframes: Keyframe[]
    options: KeyframeAnimationOptions
}

function StaggerItem({
    children,
    delay,
    duration,
    easing,
    keyframes,
    options,
}: StaggerItemProps) {
    const elementRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const element = elementRef.current
        if (!element) return

        const animation = element.animate(keyframes, {
            duration,
            easing,
            delay,
            ...options,
        })

        return () => animation.cancel()
    }, [delay, duration, easing, keyframes, options])

    return (
        <div ref={elementRef} style={{ opacity: 0 }}>
            {children}
        </div>
    )
}

// ============================================================================
// CSS Animation Classes
// ============================================================================

/**
 * Get CSS animation class for a preset
 */
export function getAnimationClass(
    preset: AnimationPreset,
    duration: MotionDuration = 'normal'
): string {
    const durationClass = {
        instant: 'duration-0',
        fast: 'duration-150',
        normal: 'duration-300',
        slow: 'duration-500',
        slower: 'duration-700',
    }[duration]

    const animationClass = {
        fadeIn: 'animate-in fade-in',
        fadeOut: 'animate-out fade-out',
        slideInUp: 'animate-in slide-in-from-bottom-2',
        slideInDown: 'animate-in slide-in-from-top-2',
        slideInLeft: 'animate-in slide-in-from-left-2',
        slideInRight: 'animate-in slide-in-from-right-2',
        slideOutUp: 'animate-out slide-out-to-top-2',
        slideOutDown: 'animate-out slide-out-to-bottom-2',
        slideOutLeft: 'animate-out slide-out-to-left-2',
        slideOutRight: 'animate-out slide-out-to-right-2',
        scaleIn: 'animate-in zoom-in-95',
        scaleOut: 'animate-out zoom-out-95',
        spin: 'animate-spin',
        pulse: 'animate-pulse',
        bounce: 'animate-bounce',
    }[preset]

    return cn(animationClass, durationClass)
}

// ============================================================================
// Exports
// ============================================================================

export type {
    AnimatePresenceProps,
    TransitionProps,
    StaggerProps,
    AnimationPreset,
    AnimationConfig,
    MotionTokens,
}
