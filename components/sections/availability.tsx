import { IconCalendarCheck, IconCalendarOff } from "@tabler/icons-react"

import { booking } from "@/content"
import { getLiveBooking } from "@/lib/live-booking"

/** Says whether bookings are on, using the client's own message when paused. */
export async function Availability() {
  const live = await getLiveBooking()
  const StatusIcon = live.isOpen ? IconCalendarCheck : IconCalendarOff
  return (
    <p
      role="status"
      className="flex items-center gap-2 rounded-3xl border bg-secondary px-4 py-2 text-left text-sm text-pretty"
    >
      <StatusIcon aria-hidden className="size-4 shrink-0 text-brand" />
      {live.isOpen ? booking.openMessage : live.pausedMessage}
    </p>
  )
}
