"use client"

import { createContext, useContext } from "react"

import type { BookingSend } from "@/hooks/use-booking-send"
import type { BookingRequest } from "@/lib/booking-request"
import type { useSendEnquiryMutation } from "@/queries/enquiries/use-enquiry-mutations"

/** Opens the booking modal. Focus returns to `opener` when it closes. Null outside the provider. */
export const OpenBookingContext = createContext<
  ((request: BookingRequest, opener: HTMLElement) => void) | null
>(null)

/** What's being sent. Kept above the modal, so closing it loses nothing. */
export const SendsContext = createContext<{
  booking: BookingSend
  urgent: ReturnType<typeof useSendEnquiryMutation>
} | null>(null)

function useSends() {
  const sends = useContext(SendsContext)
  if (!sends) throw new Error("This only works inside the BookingProvider")
  return sends
}

/** The booking being sent. */
export const useSend = () => useSends().booking

/** The urgent request being sent. */
export const useUrgentSend = () => useSends().urgent
