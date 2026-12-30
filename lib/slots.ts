import type {
  AvailabilityData,
  AvailabilityParams,
  Slot,
} from "./api/routes/bookings/booking-routes.types.ts"
import { addMonths, formatDate, formatTime, formatVisit } from "./dates.ts"

type AvailabilityInput = {
  cityId: number
  serviceIds: number[]
  people: number
  /** "2030-01" */
  month: string
  /** Today in the service's timezone. */
  today: string
  /** Blank for service time. */
  viewerTimezone: string
}

/** One month's search. The same choice always gives the same parameters. */
export function toAvailabilityParams(
  input: AvailabilityInput
): AvailabilityParams {
  const first = `${input.month}-01`
  return {
    city_id: input.cityId,
    service_ids: input.serviceIds.toSorted((a, b) => a - b).join(","),
    people: input.people,
    from: first < input.today ? input.today : first,
    to: `${addMonths(input.month, 1)}-01`,
    ...(input.viewerTimezone && { viewer_timezone: input.viewerTimezone }),
  }
}

/** Whose clock a time is shown on. */
type Side = "service" | "viewer"

/** "2030-01-07T09:00:00-08:00" in parts, exactly as the API wrote them. */
function readStart(slot: Slot, side: Side) {
  const start = side === "service" ? slot.service_start : slot.viewer_start
  return {
    date: start.slice(0, 10),
    time: start.slice(11, 16),
    offset: start.slice(19).replace("Z", "+00:00"),
  }
}

/**
 * A label for each time on one day, by `start_utc`. Says the date when it
 * isn't the visit's own, and the offset when clocks go back and a time comes
 * twice.
 */
export function slotLabels(slots: Slot[], side: Side): Record<string, string> {
  const labelled = slots.map((slot) => {
    const { date, time, offset } = readStart(slot, side)
    const isSameDay = date === readStart(slot, "service").date
    return {
      key: slot.start_utc,
      offset,
      label: `${isSameDay ? "" : `${formatDate(date)}, `}${formatTime(time)}`,
    }
  })
  return Object.fromEntries(
    labelled.map(({ key, label, offset }) => {
      const isRepeated =
        labelled.filter((other) => other.label === label).length > 1
      return [key, isRepeated ? `${label} (UTC${offset})` : label]
    })
  )
}

/** "Mon, Jan 7 at 9:00 a.m." */
export function formatSlot(slot: Slot, side: Side) {
  const { date, time } = readStart(slot, side)
  return formatVisit(date, time)
}

/** "3" to 3, or null when it isn't a whole number the API accepts. */
export function toPeople(text: string) {
  const people = /^\s*\d+\s*$/.test(text) ? Number(text) : 0
  return people >= 1 && people <= 65_535 ? people : null
}

/** Whether a chosen time is still in the latest search of a month. */
export function isStillOpen(
  slot: Slot,
  days: AvailabilityData["days"],
  month: string
) {
  if (!slot.service_start.startsWith(month)) return true
  return days.some(({ slots }) =>
    slots.some(({ start_utc }) => start_utc === slot.start_utc)
  )
}
