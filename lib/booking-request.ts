/** What a booking link asks for, from its address. */
export type BookingRequest = {
  isUrgent: boolean
  city?: string
  date?: string
  service?: string
}

/** Reads "?city=Langley&date=2026-12-28", "?service=…" or "?request=urgent". */
export const toBookingRequest = (
  params: Pick<URLSearchParams, "get">
): BookingRequest => ({
  isUrgent: params.get("request") === "urgent",
  city: params.get("city") ?? undefined,
  date: params.get("date") ?? undefined,
  service: params.get("service") ?? undefined,
})
