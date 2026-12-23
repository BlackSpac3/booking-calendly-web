"use client"

import { use } from "react"

import { OpenBookingContext } from "@/components/booking/booking-context"
import { toBookingRequest } from "@/lib/booking-request"

/**
 * Opens the booking modal over the current page. It stays a real link, so a
 * new tab, or a click before the page is ready, still reaches booking.
 */
export function BookingLink({
  href,
  onClick,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { href: string }) {
  const openBooking = use(OpenBookingContext)
  return (
    <a
      href={href}
      aria-haspopup="dialog"
      onClick={(event) => {
        onClick?.(event)
        const isNewTab =
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
        if (!openBooking || isNewTab || event.defaultPrevented) return
        event.preventDefault()
        openBooking(
          toBookingRequest(new URLSearchParams(href.split("?")[1])),
          event.currentTarget
        )
      }}
      {...props}
    />
  )
}
