import { bookingModal } from "@/content"
import type { ReviewData } from "@/lib/api/routes/bookings/booking-routes.types"
import { zoneLabel } from "@/lib/dates"
import { formatSlot } from "@/lib/slots"

const copy = bookingModal.review

/** "Mon, Jan 7 at 9:00 a.m., Vancouver time", for the visit and the customer. */
export const visitTimes = ({
  slot,
  service_timezone,
  viewer_timezone,
}: Pick<ReviewData, "slot" | "service_timezone" | "viewer_timezone">) => ({
  visit: copy.time(formatSlot(slot, "service"), zoneLabel(service_timezone)),
  viewer:
    viewer_timezone && viewer_timezone !== service_timezone
      ? copy.time(formatSlot(slot, "viewer"), zoneLabel(viewer_timezone))
      : null,
})
