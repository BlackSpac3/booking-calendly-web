/** Always written with its ™. In copy, use `site.name` rather than typing it. */
const name = "Doorzy™"

/** The business itself. Used in metadata, the header, footer and About page. */
export const site = {
  name,
  /** The parent company, whose site lists services beyond this one. */
  parentCompany: { name: `${name} Corp`, url: "https://www.doorzycorp.com/" },
  /** Where we're based, as shown to customers. */
  base: "BC",
  /** The city we name first when saying where we go. */
  mainCity: "Langley",
  region: "Fraser Valley",
  /** Where we go, until the backend's list of cities loads. */
  areaText: "Langley and the Fraser Valley",
  province: "British Columbia",
  foundedYear: "[Year founded]",
  url: "[Website address]",
  description:
    "Mobile fingerprinting, background checks and identity verification across Langley, Surrey and the Fraser Valley. We come to your home, office or workplace.",
  /** Builds the browser tab title for a page. */
  title: (page?: string) =>
    page
      ? `${page} | ${name}`
      : `${name} | Mobile fingerprinting and background checks in Langley`,
}

/**
 * How to reach Doorzy. The phone and email are only used until the backend's
 * own load: components read them through `useSiteDetails`.
 */
export const contact = {
  person: {
    name: "[Contact Person]",
    role: "Operations & Business Development",
    photo: "[Photo of Contact Person]",
  },
  phone: {
    display: "1 (672) 472-5666",
    href: "tel:+16724725666",
  },
  email: "[Email]",
  hours: "[Hours]",
  languages: "[Languages spoken]",
  /** No street address: every visit is at the customer's door. */
  location: "Mobile and by appointment, based in BC.",
}

/** Labels for actions that repeat across the site. */
export const actions = {
  book: "Book now",
  bookAppointment: "Book an appointment",
  urgent: "Request urgent",
  call: "Call",
  callNumber: (number: string) => `Call ${number}`,
  menu: "Menu",
  mainNav: "Main",
  /** Doorzy Corp's own site, for everything we don't do here. */
  otherServices: "Other services",
  close: "Close",
  homeLink: `${site.name} home`,
  /** Screen readers hear this after a link to another site. */
  newTab: "(opens in a new tab)",
  theme: "Switch between light and dark",
}

export const footer = {
  contactTitle: "Contact",
  areasTitle: "Where we go",
  pagesTitle: "Pages",
  bookLink: "Book a visit",
  copyright: `© ${new Date().getFullYear()} ${site.name}`,
}
