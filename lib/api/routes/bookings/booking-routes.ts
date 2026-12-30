import { defineMutation, defineQuery } from "../../route-types.ts"
import type {
  AvailabilityData,
  AvailabilityParams,
  BookingInput,
  Receipt,
  ReviewData,
  VisitDetails,
} from "./booking-routes.types.ts"

export const BOOKING_QUERIES = {
  availability: defineQuery<AvailabilityParams, AvailabilityData>({
    request: (params) => ({
      method: "GET",
      url: "/public/availability",
      params,
    }),
  }),
}

export const BOOKING_MUTATIONS = {
  /** Checks the details and the time. Doesn't hold the time. */
  review: defineMutation<VisitDetails, ReviewData>({
    request: (data) => ({
      method: "POST",
      url: "/public/bookings/review",
      data,
    }),
  }),
  /** Holds the time. Sending the same input again returns the same receipt. */
  create: defineMutation<BookingInput, Receipt>({
    request: (data) => ({ method: "POST", url: "/public/bookings", data }),
    invalidates: [["bookings", "availability"]],
  }),
}
