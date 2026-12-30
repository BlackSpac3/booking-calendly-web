import { contact, mainNav, routes, services, site } from "@/content"
import { useIsHydrated } from "@/hooks/use-is-hydrated"
import type { PublicConfig } from "@/lib/api/routes/site/site-routes.types"
import { toSiteDetails, type SiteDetails } from "@/lib/api/site-details"
import { useSiteConfigQuery } from "@/queries/site/use-site-queries"

const own = {
  phone: contact.phone,
  email: contact.email,
  otherServicesUrl: site.parentCompany.url,
  areaText: site.areaText,
  services,
}

/** What the site shows for a configuration. Booking uses a fresh one. */
export const readSiteDetails = (config: PublicConfig | null) =>
  toSiteDetails(config, own)

/**
 * Contact details, cities and services from the backend. Until they load, or
 * if they can't, the site's own details show.
 */
export function useSiteDetails(): SiteDetails {
  const { data } = useSiteConfigQuery()
  // The backend can answer before the whole page has hydrated, and those
  // parts must first render what the server did.
  const isHydrated = useIsHydrated()
  return readSiteDetails((isHydrated && data) || null)
}

/** The main menu, without About while the backend hides it. */
export function useMainNav() {
  const { isAboutVisible } = useSiteDetails()
  return isAboutVisible
    ? mainNav
    : mainNav.filter(({ href }) => href !== routes.about)
}
