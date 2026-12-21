"use client"

import { MotionConfig } from "motion/react"

/**
 * Visitors who ask for reduced motion still get fades, but nothing moves or
 * scales. Without JavaScript, revealed content shows at once (see noscript).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
      </noscript>
    </MotionConfig>
  )
}
