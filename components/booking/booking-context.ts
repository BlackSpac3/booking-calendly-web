"use client"

import { createContext } from "react"

import type { BookingRequest } from "@/lib/booking-request"

/** Opens the booking modal. Focus returns to `opener` when it closes. Null outside the provider. */
export const OpenBookingContext = createContext<
  ((request: BookingRequest, opener: HTMLElement) => void) | null
>(null)
