/** The booking modal's screens, in order. */
export const BOOKING_STEPS = [
  "service",
  "city",
  "time",
  "details",
  "review",
] as const
export type BookingStep = (typeof BOOKING_STEPS)[number]

/** The first step whose answer isn't known yet. */
export function firstStep(known: {
  service: boolean
  city: boolean
}): BookingStep {
  if (!known.service) return "service"
  return known.city ? "time" : "city"
}

/** The step before this one, or undefined on the first. */
export function previousStep(step: BookingStep): BookingStep | undefined {
  return BOOKING_STEPS[BOOKING_STEPS.indexOf(step) - 1]
}
