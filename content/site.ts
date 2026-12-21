/** The business itself. Used in metadata, the header, footer and About page. */
export const site = {
  /** "BC" is short for Booking Calendly (not British Columbia). No ™ for now. */
  name: "Doorzy BC",
  parentCompany: "Doorzy",
  baseCity: "Langley",
  region: "Fraser Valley",
  province: "British Columbia",
  foundedYear: "[Year founded]",
  url: "[Website address]",
  description:
    "Mobile fingerprinting, ID verification and document services across Langley and the Fraser Valley. Pick your city and day, and we confirm your visit.",
  /** Builds the browser tab title for a page. */
  title: (page?: string) =>
    page
      ? `${page} | Doorzy BC`
      : "Doorzy BC | Mobile fingerprinting and ID verification in Langley",
}

/** How to reach Doorzy. Shown in the header, footer and on the Contact and Book pages. */
export const contact = {
  person: {
    name: "Nadia R.",
    role: "Operations & Business Development",
    photo: "[Photo of Nadia]",
  },
  phone: {
    display: "1 (672) 472-5666",
    href: "tel:+16724725666",
  },
  email: "[Email]",
  hours: "[Hours]",
  languages: "[Languages spoken]",
  /** No street address: every visit is at the customer's door. */
  location: "Mobile and by appointment, based in Langley, British Columbia.",
}

/** Labels for actions that repeat across the site. */
export const actions = {
  book: "Book now",
  urgent: "Request urgent",
  call: "Call",
  callNumber: `Call ${contact.phone.display}`,
  menu: "Menu",
  mainNav: "Main",
  close: "Close",
  homeLink: `${site.name} home`,
  theme: "Switch between light and dark",
}

export const footer = {
  contactTitle: "Contact",
  areasTitle: "Where we go",
  pagesTitle: "Pages",
  bookLink: "Book a visit",
  copyright: `© ${new Date().getFullYear()} ${site.name}, a ${site.parentCompany} company`,
}
