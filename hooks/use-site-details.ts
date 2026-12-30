import { contact, mainNav, routes, services, site } from "@/content"
import { toSiteDetails, type SiteDetails } from "@/lib/api/site-details"
import { useSiteConfigQuery } from "@/queries/site/use-site-queries"

const own = {
  phone: contact.phone,
  email: contact.email,
  otherServicesUrl: site.parentCompany.url,
  areaText: site.areaText,
  services,
}

/**
 * Contact details, cities and services from the backend. Until they load, or
 * if they can't, the site's own details show.
 */
export function useSiteDetails(): SiteDetails {
  return toSiteDetails(useSiteConfigQuery().data ?? null, own)
}

/** The main menu, without About while the backend hides it. */
export function useMainNav() {
  const { isAboutVisible } = useSiteDetails()
  return isAboutVisible
    ? mainNav
    : mainNav.filter(({ href }) => href !== routes.about)
}
