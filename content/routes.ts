import { site } from "@/content/site"

/** Every route and in-page target. Change a path here and every link follows. */
export const routes = {
  home: "/",
  services: "/services",
  about: "/about",
  contact: "/contact",
  /** Not a page: links to it open the booking modal (see `SiteLink`). */
  book: "/book",
  admin: "/admin",
}

/** Booking with a service already chosen. */
export const bookService = (serviceId: string) =>
  `${routes.book}?service=${serviceId}`

/** Booking opened on the urgent form. */
export const bookUrgent = `${routes.book}?request=urgent`

/** A service's section on the Services page. */
export const serviceSection = (serviceId: string) =>
  `${routes.services}#${serviceId}`

export const mainNav = [
  { label: "Home", href: routes.home },
  { label: "Services", href: routes.services },
  { label: "About us", href: routes.about },
  { label: "Contact us", href: routes.contact },
]

/** Doorzy Corp's own site, for everything we don't do here. Opens in a new tab. */
export const otherServices = {
  label: "Other services",
  href: site.parentCompany.url,
}

/** The Contact page with a topic already chosen. */
export const contactAbout = (topicId: string) =>
  `${routes.contact}?topic=${topicId}`
