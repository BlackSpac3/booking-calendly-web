import { useQuery } from "@tanstack/react-query"

import { siteQueries } from "./site-options"

export const useSiteConfigQuery = (
  options: { refetchOnMount?: "always" } = {}
) => useQuery({ ...siteQueries.config(), ...options })

/** The list rarely changes, so one load lasts the whole visit. */
export const useTimezonesQuery = () =>
  useQuery({ ...siteQueries.timezones(), staleTime: Infinity })
