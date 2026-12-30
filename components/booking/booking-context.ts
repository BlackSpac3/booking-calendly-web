"use client"

import { createContext, useContext } from "react"

import type { BookingSend } from "@/hooks/use-booking-send"
import type { BookingRequest } from "@/lib/booking-request"

/** Opens the booking modal. Focus returns to `opener` when it closes. Null outside the provider. */
export const OpenBookingContext = createContext<
  ((request: BookingRequest, opener: HTMLElement) => void) | null
>(null)

export const BookingSendContext = createContext<BookingSend | null>(null)

/** The booking being sent. Only for what's inside the modal. */
export function useSend() {
  const send = useContext(BookingSendContext)
  if (!send) throw new Error("useSend needs the BookingProvider")
  return send
}
