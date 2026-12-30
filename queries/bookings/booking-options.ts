import {
  BOOKING_MUTATIONS,
  BOOKING_QUERIES,
} from "../../lib/api/routes/bookings/booking-routes.ts"
import { createMutationOptions } from "../factories/mutation-options-factory.ts"
import { createQueryOptions } from "../factories/query-options-factory.ts"

export const bookingQueries = createQueryOptions(BOOKING_QUERIES, ["bookings"])
export const bookingMutations = createMutationOptions(BOOKING_MUTATIONS, [
  "bookings",
])
