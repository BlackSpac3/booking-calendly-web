/** Checked by `npm run typecheck`: each line below must stay a type error. */
import { bookingQueries } from "../../queries/bookings/booking-options.ts"
import { defineQuery } from "./route-types.ts"
import { BOOKING_MUTATIONS } from "./routes/bookings/booking-routes.ts"
import type { VisitDetails } from "./routes/bookings/booking-routes.types.ts"

defineQuery<void, object>({
  // @ts-expect-error a query must be a GET
  request: () => ({ method: "POST", url: "/x" }),
})

// @ts-expect-error a different result needs a transform
defineQuery<void, { a: string }, number>({
  request: () => ({ method: "GET", url: "/x" }),
})

bookingQueries.availability({
  city_id: 2,
  service_ids: "1",
  // @ts-expect-error people must be a number
  people: "2",
  from: "2030-01-07",
  to: "2030-01-08",
})

// @ts-expect-error submission_key is required to create
BOOKING_MUTATIONS.create.request({} as VisitDetails)
