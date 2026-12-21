"use client"

import { AnimatePresence, motion } from "motion/react"

import { EASE_ENTER } from "@/components/motion/reveal"

/**
 * Cross-fades content that is replaced in place (a form for another form, one
 * city's dates for the next). The first render shows without animating.
 */
export function Swap({
  swapKey,
  className,
  children,
}: {
  swapKey: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={swapKey}
        className={className}
        initial={{ opacity: 0, y: 6 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.28, ease: EASE_ENTER },
        }}
        exit={{ opacity: 0, transition: { duration: 0.1, ease: "easeOut" } }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
