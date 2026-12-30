"use client"

import { useCallback, useEffect, useState } from "react"

/** For a button that has to rest after too many tries. */
export function useCooldown(ms = 60_000) {
  const [isCooling, setIsCooling] = useState(false)
  useEffect(() => {
    if (!isCooling) return
    const timer = setTimeout(() => setIsCooling(false), ms)
    return () => clearTimeout(timer)
  }, [isCooling, ms])
  const start = useCallback(() => setIsCooling(true), [])
  return [isCooling, start] as const
}
