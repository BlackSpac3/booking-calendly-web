"use client"

import { motion, type HTMLMotionProps, type Variants } from "motion/react"

/**
 * Scroll reveals for the public pages. One entrance per element, played once,
 * short travel and a strong ease-out, so content is readable almost at once.
 * Reduced motion keeps the fade and drops the movement (see MotionProvider).
 */

export const EASE_ENTER = [0.22, 1, 0.36, 1] as const
export const EASE_MOVE = [0.65, 0, 0.35, 1] as const

const viewport = { once: true, margin: "0px 0px -10% 0px" }

const variants = {
  rise: {
    hidden: { opacity: 0, y: 14 },
    shown: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: EASE_ENTER },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.97, y: 10 },
    shown: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE_ENTER },
    },
  },
} satisfies Record<string, Variants>

type Tag = "div" | "section" | "article" | "ul" | "ol" | "dl" | "li"
type Variant = keyof typeof variants

type RevealProps = Omit<HTMLMotionProps<"div">, "variants"> & {
  as?: Tag
  variant?: Variant
  delay?: number
}

/** Fades and lifts one block into place the first time it scrolls into view. */
export function Reveal({
  as = "div",
  variant = "rise",
  delay = 0,
  ...props
}: RevealProps) {
  const Component = motion[as] as typeof motion.div
  const { hidden, shown } = variants[variant]
  return (
    <Component
      data-reveal=""
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      variants={{
        hidden,
        shown: { ...shown, transition: { ...shown.transition, delay } },
      }}
      {...props}
    />
  )
}

/** A list or grid whose items arrive one after another, 60ms apart. */
export function RevealGroup({
  as = "div",
  stagger = 0.06,
  delay = 0,
  ...props
}: Omit<HTMLMotionProps<"div">, "variants"> & {
  as?: Tag
  stagger?: number
  delay?: number
}) {
  const Component = motion[as] as typeof motion.div
  return (
    <Component
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      variants={{
        hidden: {},
        shown: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      {...props}
    />
  )
}

/** One item of a RevealGroup. Takes its timing from the group. */
export function RevealItem({
  as = "div",
  variant = "rise",
  ...props
}: Omit<HTMLMotionProps<"div">, "variants"> & { as?: Tag; variant?: Variant }) {
  const Component = motion[as] as typeof motion.div
  return <Component data-reveal="" variants={variants[variant]} {...props} />
}

/** A rule that draws from the left as its item arrives. */
export function RevealLine({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden
      data-reveal=""
      className={className}
      style={{ originX: 0 }}
      variants={{
        hidden: { scaleX: 0 },
        shown: {
          scaleX: 1,
          transition: { duration: 0.8, ease: EASE_ENTER, delay: 0.1 },
        },
      }}
    />
  )
}

/** Uncovers its content top to bottom, like the hero's scan, as its item arrives. */
export function ScanReveal({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      variants={{
        hidden: { clipPath: "inset(0 0 100% 0)" },
        shown: {
          clipPath: "inset(0 0 0% 0)",
          transition: { duration: 1.1, ease: EASE_MOVE, delay: 0.15 },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
