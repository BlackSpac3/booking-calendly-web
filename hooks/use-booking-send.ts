"use client"

import { useState } from "react"

import { useCooldown } from "@/hooks/use-cooldown"
import type {
  BookingInput,
  ReviewData,
} from "@/lib/api/routes/bookings/booking-routes.types"
import { readSend } from "@/lib/booking-send"
import { toBookingInput } from "@/lib/visit-details"
import { useCreateBookingMutation } from "@/queries/bookings/use-booking-mutations"

/** A request on its way, or one that may have arrived. Kept in memory only. */
type Attempt = {
  review: ReviewData
  /** Sent word for word every time, so it can only be booked once. */
  input: BookingInput
  /** A send got no clear answer, so it may already be booked. */
  isUnsure: boolean
}

export type BookingSend = ReturnType<typeof useBookingSend>

/** Sends a reviewed booking and remembers it until its outcome is known. */
export function useBookingSend() {
  const [attempt, setAttempt] = useState<Attempt | null>(null)
  const [isWaiting, startWaiting] = useCooldown()
  const {
    mutate,
    reset,
    data: receipt,
    error,
    isPending,
  } = useCreateBookingMutation()

  const send = (review: ReviewData) => {
    if (isPending || isWaiting) return
    const next =
      attempt?.review === review
        ? attempt
        : { review, input: toBookingInput(review), isUnsure: false }
    setAttempt(next)
    mutate(next.input, {
      onError: (failure) => {
        const { isUnsure, advice } = readSend(failure, next.isUnsure)
        if (advice.includes("wait")) startWaiting()
        setAttempt({ ...next, isUnsure })
      },
    })
  }

  const clear = () => {
    setAttempt(null)
    reset()
  }

  const { isUnsure, advice } = readSend(error, attempt?.isUnsure ?? false)
  return {
    attempt,
    receipt,
    error,
    isUnsure,
    advice,
    isPending,
    isWaiting,
    send,
    clear,
  }
}
