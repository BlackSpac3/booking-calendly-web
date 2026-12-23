"use client"

import { useEffect, useState } from "react"

import type { LiveBooking } from "@/lib/live-booking"

/** Loads open days and times when first used. `reload` keeps the old ones on screen meanwhile. */
export function useAvailability() {
  const [data, setData] = useState<LiveBooking | null>(null)
  const [hasFailed, setHasFailed] = useState(false)
  const [round, setRound] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetch("/api/availability", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Availability: ${response.status}`)
        return response.json()
      })
      .then(setData)
      .catch((error) => {
        if (controller.signal.aborted) return
        console.error(error)
        setHasFailed(true)
      })
    return () => controller.abort()
  }, [round])

  const reload = () => {
    setHasFailed(false)
    setRound(round + 1)
  }
  return { data, hasFailed, reload }
}
