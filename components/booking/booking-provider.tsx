"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { Suspense, useCallback, useState } from "react"

import { OpenBookingContext } from "@/components/booking/booking-context"
import { BookingModal } from "@/components/booking/booking-modal"
import { toBookingRequest, type BookingRequest } from "@/lib/booking-request"

/** Set by the redirect from the old /book page (see next.config.ts). */
const URL_FLAG = "book"

type State = {
  request: BookingRequest
  isOpen: boolean
  opener?: HTMLElement
}

/** Holds the booking modal, so any page's booking links can open it. */
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>({
    request: { isUrgent: false },
    isOpen: false,
  })
  const open = useCallback(
    (request: BookingRequest, opener: HTMLElement) =>
      setState({ request, isOpen: true, opener }),
    []
  )
  return (
    <OpenBookingContext value={open}>
      {children}
      <Suspense fallback={null}>
        <ModalFromState state={state} setState={setState} />
      </Suspense>
    </OpenBookingContext>
  )
}

/** Open because a link was clicked, or because the address asks for it. */
function ModalFromState({
  state,
  setState,
}: {
  state: State
  setState: (state: State) => void
}) {
  const pathname = usePathname()
  const params = useSearchParams()
  const isFromUrl = !state.isOpen && params.has(URL_FLAG)
  const request = isFromUrl ? toBookingRequest(params) : state.request
  const close = () => {
    setState({ ...state, request, isOpen: false })
    // Next.js follows replaceState, so this also clears `isFromUrl`.
    if (params.has(URL_FLAG)) window.history.replaceState(null, "", pathname)
  }
  return (
    <BookingModal
      isOpen={state.isOpen || isFromUrl}
      request={request}
      opener={state.opener}
      onClose={close}
    />
  )
}
