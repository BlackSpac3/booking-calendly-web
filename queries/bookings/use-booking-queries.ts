import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useCallback } from "react"

import type { AvailabilityParams } from "@/lib/api/routes/bookings/booking-routes.types"

import { bookingQueries } from "./booking-options"

export const useAvailabilityQuery = (
  params: AvailabilityParams,
  options: { enabled?: boolean } = {}
) => useQuery({ ...bookingQueries.availability(params), ...options })

/** Forgets the open times, so the next look fetches them. */
export function useForgetAvailability() {
  const queryClient = useQueryClient()
  return useCallback(
    () => queryClient.removeQueries({ queryKey: ["bookings", "availability"] }),
    [queryClient]
  )
}
