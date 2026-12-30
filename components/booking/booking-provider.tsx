"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { Suspense, useCallback, useState } from "react"

import {
  OpenBookingContext,
  SendsContext,
} from "@/components/booking/booking-context"
import { BookingModal } from "@/components/booking/booking-modal"
import { useBookingSend } from "@/hooks/use-booking-send"
import { toBookingRequest, type BookingRequest } from "@/lib/booking-request"
import { useSendEnquiryMutation } from "@/queries/enquiries/use-enquiry-mutations"

/** Set by the redirect from the old /book page (see next.config.ts). */
const URL_FLAG = "book"

type State = {
  request: BookingRequest
  isOpen: boolean
  opener?: HTMLElement
  /** Forgets the outcomes that were on screen, once the modal has closed. */
  forgetSeen?: () => void
}

/** Holds the booking modal, so any page's booking links can open it. */
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>({
    request: { isUrgent: false },
    isOpen: false,
  })
  // Kept here, not in the modal, so closing it can't lose a request on its way.
  const booking = useBookingSend()
  const urgent = useSendEnquiryMutation()
  // An outcome that arrives after closing is kept for the next opening.
  const getForgetSeen = () => {
    const hasReceipt = Boolean(booking.receipt)
    const isUrgentSettled = !urgent.isPending
    return () => {
      if (hasReceipt) booking.clear()
      if (isUrgentSettled) urgent.reset()
    }
  }
  const open = useCallback(
    (request: BookingRequest, opener: HTMLElement) =>
      setState({ request, isOpen: true, opener }),
    []
  )
  return (
    <OpenBookingContext value={open}>
      {children}
      <SendsContext value={{ booking, urgent }}>
        <Suspense fallback={null}>
          <ModalFromState
            state={state}
            setState={setState}
            getForgetSeen={getForgetSeen}
          />
        </Suspense>
      </SendsContext>
    </OpenBookingContext>
  )
}

/** Open because a link was clicked, or because the address asks for it. */
function ModalFromState({
  state,
  setState,
  getForgetSeen,
}: {
  state: State
  setState: (state: State) => void
  getForgetSeen: () => () => void
}) {
  const pathname = usePathname()
  const params = useSearchParams()
  const isFromUrl = !state.isOpen && params.has(URL_FLAG)
  const request = isFromUrl ? toBookingRequest(params) : state.request
  const close = () => {
    setState({
      ...state,
      request,
      isOpen: false,
      forgetSeen: getForgetSeen(),
    })
    // Next.js follows replaceState, so this also clears `isFromUrl`.
    if (params.has(URL_FLAG)) window.history.replaceState(null, "", pathname)
  }
  return (
    <BookingModal
      isOpen={state.isOpen || isFromUrl}
      request={request}
      opener={state.opener}
      onClose={close}
      onClosed={state.forgetSeen}
    />
  )
}
