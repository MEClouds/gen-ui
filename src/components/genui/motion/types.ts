/**
 * GenUI Motion Types
 * 
 * Type definitions for the Motion system.
 */

import type { MotionDuration, MotionEasing } from '../core/types'

// ============================================================================
// Motion Tokens
// ============================================================================

/**
 * Motion token configuration
 */
export interface MotionTokens {
    /**
     * Duration tokens in milliseconds
     */
    durations: Record<MotionDuration, number>

    /**
     * Easing tokens as CSS timing functions
     */
    easings: Record<MotionEasing, string>
}

/**
 * Default motion tokens
 */
export const defaultMotionTokens: MotionTokens = {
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

// ============================================================================
// Animation Presets
// ============================================================================

/**
 * Animation preset names
 */
export type AnimationPreset =
    | 'fadeIn'
    | 'fadeOut'
    | 'slideInUp'
    | 'slideInDown'
    | 'slideInLeft'
    | 'slideInRight'
    | 'slideOutUp'
    | 'slideOutDown'
    | 'slideOutLeft'
    | 'slideOutRight'
    | 'scaleIn'
    | 'scaleOut'
    | 'spin'
    | 'pulse'
    | 'bounce'

/**
 * Animation configuration
 */
export interface AnimationConfig {
    /**
     * CSS keyframes
     */
    keyframes: Keyframe[]

    /**
     * Animation options
     */
    options: KeyframeAnimationOptions
}

// ============================================================================
// Presence Props
// ============================================================================

/**
 * AnimatePresence props
 */
export interface AnimatePresenceProps {
    /**
     * Whether the child is present
     */
    present: boolean

    /**
     * Child to animate
     */
    children: React.ReactNode

    /**
     * Enter animation preset or config
     */
    enter?: AnimationPreset | AnimationConfig

    /**
     * Exit animation preset or config
     */
    exit?: AnimationPreset | AnimationConfig

    /**
     * Animation duration
     */
    duration?: MotionDuration

    /**
     * Animation easing
     */
    easing?: MotionEasing

    /**
     * Callback when enter animation completes
     */
    onEnterComplete?: () => void

    /**
     * Callback when exit animation completes
     */
    onExitComplete?: () => void
}

// ============================================================================
// Transition Props
// ============================================================================

/**
 * Transition props for layout animations
 */
export interface TransitionProps {
    /**
     * Children to transition
     */
    children: React.ReactNode

    /**
     * Transition duration
     */
    duration?: MotionDuration

    /**
     * Transition easing
     */
    easing?: MotionEasing

    /**
     * Properties to transition
     */
    properties?: string[]

    /**
     * Custom class name
     */
    className?: string
}

// ============================================================================
// Stagger Props
// ============================================================================

/**
 * Stagger animation props
 */
export interface StaggerProps {
    /**
     * Children to stagger
     */
    children: React.ReactNode

    /**
     * Delay between each child
     */
    staggerDelay?: number

    /**
     * Initial delay before first child
     */
    initialDelay?: number

    /**
     * Animation preset
     */
    animation?: AnimationPreset

    /**
     * Animation duration
     */
    duration?: MotionDuration

    /**
     * Animation easing
     */
    easing?: MotionEasing

    /**
     * Custom class name
     */
    className?: string
}
