import { IconCalendarOff } from "@tabler/icons-react"

import { booking } from "@/content"
import { getLiveBooking } from "@/lib/live-booking"

/**
 * Says whether bookings are on, using the client's own message when paused.
 * While open, a pulsing dot shows the calendar is live.
 */
export async function Availability() {
  const live = await getLiveBooking()
  return (
    <p
      role="status"
      className="flex items-center gap-2.5 rounded-3xl border bg-secondary px-4 py-2 text-left text-sm text-pretty"
    >
      {live.isOpen ? (
        <span aria-hidden className="relative grid size-4 place-items-center">
          <span className="absolute size-2 rounded-full bg-brand motion-safe:animate-live" />
          <span className="relative size-2 rounded-full bg-brand" />
        </span>
      ) : (
        <IconCalendarOff aria-hidden className="size-4 shrink-0 text-brand" />
      )}
      {live.isOpen ? booking.openMessage : live.pausedMessage}
    </p>
  )
}
