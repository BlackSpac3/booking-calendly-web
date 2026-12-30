import { useQuery } from "@tanstack/react-query"

import type { AvailabilityParams } from "@/lib/api/routes/bookings/booking-routes.types"

import { bookingQueries } from "./booking-options"

export const useAvailabilityQuery = (
  params: AvailabilityParams,
  options: { enabled?: boolean } = {}
) => useQuery({ ...bookingQueries.availability(params), ...options })
