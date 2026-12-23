import { site } from "@/content"

/** Copy used only on the Services page. Services themselves are in `@/content/services`. */
export const servicesPage = {
  meta: {
    title: "Services and prices",
    description:
      "Mobile fingerprinting, ID verification, affidavits and security guards, done at your door in Langley, Surrey, Abbotsford and across the Fraser Valley.",
  },
  header: {
    title: "Everything you need verified, in one visit",
    description:
      "Four services, all done at your home, office or job site. Pick one to see who it's for, what it costs and how to book.",
  },
  jumpLabel: "Jump to a service",
  usesTitle: "Used for",
  priceLabel: "Price",
  groupDays: {
    title: "Group days",
    description:
      "Need a whole team fingerprinted or checked? We set up on site for a day, so nobody has to travel.",
    audiences: ["Employers", "Care homes", "Schools", "Security firms"],
    action: "Plan a group day",
  },
  other: {
    title: "Looking for something else?",
    description: `${site.parentCompany.name} also handles cleaning, property management, technology and more.`,
  },
  prices: {
    title: "Prices",
    description:
      "One price per service. We confirm the total, travel included, before we set out.",
    serviceColumn: "Service",
    priceColumn: "Price",
    travelLabel: "Travel fee",
    taxLabel: "Tax",
  },
  questions: {
    title: "Questions about services",
    ids: ["rcmp-fee", "results", "id", "affidavit", "groups", "payment"],
  },
  closing: {
    title: "Ready when you are",
    description:
      "Pick your city, day and time, and we'll confirm your visit. Have a deadline? Tell us it's urgent.",
  },
}
