import type { City, PublicConfig } from "./routes/site/site-routes.types.ts"

type Phone = { display: string; href: string }

type OwnService = {
  id: string
  name: string
  /** Matches the backend's name in lower case, with hyphens as spaces. */
  apiName?: RegExp
  /** Wins when a name fits several services, so a mixed one stays offline. */
  isMatchedFirst?: boolean
  isBookable: boolean
}

/** What the site says by itself, until the backend's configuration loads. */
export type OwnDetails = {
  phone: Phone
  email: string
  otherServicesUrl: string
  areaText: string
  services: OwnService[]
}

export type SiteService = {
  /** The backend's id, for searches and bookings. */
  id: number
  name: string
  description?: string
  /** The same service in `content/services.ts`, when the site knows it. */
  siteId?: string
  canBook: boolean
}

export type SiteDetails = {
  isPaused: boolean
  isAboutVisible: boolean
  phone?: Phone
  email?: string
  address?: string
  otherServicesUrl?: string
  cities: City[]
  /** The cities in a sentence, such as "Surrey, Langley and Delta". */
  cityList: string
  services: SiteService[]
  /** Services from `content/services.ts` that can be booked online. */
  bookableIds: string[]
}

function toPhone(display: string): Phone {
  const digits = display.replace(/\D/g, "")
  // A Canadian number needs its country code to be dialled from anywhere.
  return { display, href: `tel:+${digits.length === 10 ? "1" : ""}${digits}` }
}

// `URL.parse` would be shorter, but Safari 17 and older don't have it.
const toHttpsUrl = (url: string | undefined) =>
  url && URL.canParse(url) && new URL(url).protocol === "https:"
    ? url
    : undefined

function listNames(names: string[]) {
  return names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`
    : names[0]
}

/** "on-site-photos" to "On site photos". Names with capitals stay as typed. */
function toDisplayName(name: string) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) return name
  const words = name.replaceAll("-", " ")
  return words[0].toUpperCase() + words.slice(1)
}

function toSiteServices(
  services: PublicConfig["services"],
  own: OwnService[]
): SiteService[] {
  return services.map((service) => {
    const name = service.service_name.trim()
    const plainName = name.toLowerCase().replace(/[-\s]+/g, " ")
    const matches = own.filter(({ apiName }) => apiName?.test(plainName))
    const match =
      matches.find(({ isMatchedFirst }) => isMatchedFirst) ?? matches[0]
    return {
      id: service.id,
      name: match?.name ?? toDisplayName(name),
      description: service.description || undefined,
      siteId: match?.id,
      canBook: service.is_bookable && (match?.isBookable ?? true),
    }
  })
}

/** Turns the backend's configuration into what the site shows. */
export function toSiteDetails(
  config: PublicConfig | null,
  own: OwnDetails
): SiteDetails {
  if (!config) {
    return {
      isPaused: false,
      isAboutVisible: true,
      phone: own.phone,
      // Copy the client hasn't supplied yet looks like "[Email]".
      email: own.email.includes("[") ? undefined : own.email,
      address: undefined,
      otherServicesUrl: own.otherServicesUrl,
      cities: [],
      cityList: own.areaText,
      services: [],
      bookableIds: own.services
        .filter(({ isBookable }) => isBookable)
        .map(({ id }) => id),
    }
  }
  // The backend can send an empty list as null.
  const cities = config.cities ?? []
  const services = toSiteServices(config.services ?? [], own.services)
  return {
    isPaused: !config.online_booking,
    isAboutVisible: config.about_visible,
    phone: config.business_phone ? toPhone(config.business_phone) : undefined,
    email: config.business_email || undefined,
    address: config.business_address || undefined,
    otherServicesUrl: toHttpsUrl(config.other_services_url),
    cities,
    cityList: listNames(cities.map(({ name }) => name)) ?? own.areaText,
    services,
    bookableIds: services.flatMap(({ siteId, canBook }) =>
      siteId && canBook ? [siteId] : []
    ),
  }
}
