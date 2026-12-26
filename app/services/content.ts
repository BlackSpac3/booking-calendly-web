import { site } from "@/content"

/** Copy used only on the Services page. Services themselves are in `@/content/services`. */
export const servicesPage = {
  meta: {
    title: "Services and prices",
    description:
      "Mobile fingerprinting, background checks, identity verification, affidavits and security guards in Langley, Surrey and across the Fraser Valley.",
  },
  header: {
    title: "Everything you need verified, in one visit",
    description:
      "All done at your home, office or job site. Pick one to see who it's for, what it costs and how to book.",
  },
  listTitle: "Our services",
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
      "Pick a service, city and time, and we'll confirm your visit. Have a deadline? Tell us it's urgent.",
  },
}
