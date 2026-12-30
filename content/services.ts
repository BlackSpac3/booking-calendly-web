import {
  IconCertificate,
  IconFileSearch,
  IconFingerprint,
  IconId,
  IconShieldCheck,
  IconUsersGroup,
  type Icon,
} from "@tabler/icons-react"

import { visit } from "@/content/visit"

export type Service = {
  /** Used in booking and contact links, and saved with requests. Don't change it. */
  id: string
  /** The service's page address, under /services/. */
  slug: string
  name: string
  icon: Icon
  /** One or two sentences, for cards. */
  summary: string
  /** Short label for the service's main button. */
  action: string
  /** May be booked online, if the backend allows it too. Otherwise it's arranged through the Contact page. */
  isBookable: boolean
  /** Finds this service in the backend's list, by its name in lower case without hyphens. */
  apiName?: RegExp
  /** Wins when a name fits several services, so a mixed one stays offline. */
  isMatchedFirst?: boolean
  /** The service's page: what it is, who it's for, what to have ready and what to know. */
  details: {
    intro: string
    uses: string[]
    prepare: string[]
    notes: string[]
  }
  /** The service's own page. Questions are FAQ ids. */
  page: {
    title: string
    metaDescription: string
    questionIds: string[]
  }
  price: string
}

/** The services. Order here is the order everywhere. */
export const services: Service[] = [
  {
    id: "fingerprinting",
    slug: "mobile-fingerprinting",
    name: "Fingerprinting",
    icon: IconFingerprint,
    page: {
      title: "Mobile fingerprinting",
      metaDescription:
        "Fingerprints taken at your home, office or job site in Langley, Surrey and the Fraser Valley, for immigration, US waivers, FBI checks and security licences.",
      questionIds: ["rcmp-fee", "results", "id"],
    },
    summary:
      "Prints taken at your home, office or job site. Tell us who asked for them and we'll confirm what your request needs.",
    action: "Book fingerprinting",
    isBookable: true,
    apiName: /fingerprint/,
    details: {
      intro:
        "We take your fingerprints wherever suits you and send them where they need to go. Tell us which organization asked for them, and we'll confirm the right type of check before we come.",
      uses: [
        "Immigration, PR and citizenship",
        "US waivers and FBI checks",
        "Security licence applications",
        "Record suspensions (pardons)",
        "Name changes",
      ],
      prepare: visit.bring.items,
      notes: [
        "[What the price includes]",
        "[Digital, ink and roll, or both]",
        "Certified checks carry a $25 RCMP fee, waived for some applicants.",
        // TODO(client): never claim RCMP accreditation for Doorzy unless it is on the RCMP list.
        "[Accreditation or accredited partner statement]",
      ],
    },
    price: "[Price]",
  },
  {
    // TODO(client): confirm which checks are offered and who submits them.
    // Never claim RCMP accreditation for Doorzy unless it is on the RCMP list.
    id: "background-checks",
    slug: "background-checks",
    name: "Background checks and clearances",
    icon: IconFileSearch,
    page: {
      title: "Background checks and clearances",
      metaDescription:
        "Help with criminal record checks and police certificates for work, immigration and licensing. We come to you in Langley, Surrey and the Fraser Valley.",
      questionIds: ["not-sure", "results", "rcmp-fee", "id"],
    },
    summary:
      "Criminal record checks and police certificates for work, immigration and licensing. We help you work out which one you need.",
    action: "Book a background check",
    isBookable: true,
    apiName: /background check/,
    details: {
      intro:
        "Employers, immigration offices and licensing bodies often ask for a criminal record check or a police certificate. Tell us who's asking. We'll confirm the right check, and take your fingerprints at your door if it needs them.",
      uses: [
        "Employment and volunteering",
        "Vulnerable sector checks",
        "Police certificates for immigration",
        "Professional licences",
        "Checks for other countries",
      ],
      prepare: visit.bring.items,
      notes: [
        "[What the price includes]",
        "[Which checks we submit, and through which accredited partner]",
        "Vulnerable sector checks are completed by police. We take the fingerprints when they're needed.",
        "Certified checks carry a $25 RCMP fee, waived for some applicants.",
      ],
    },
    price: "[Price]",
  },
  {
    id: "id-verification",
    slug: "identity-verification",
    name: "Identity verification",
    icon: IconId,
    page: {
      title: "Identity verification",
      metaDescription:
        "In-person checks of government photo ID for lawyers, notaries and realtors, done wherever your client is in Langley, Surrey and the Fraser Valley.",
      questionIds: ["id", "where", "payment"],
    },
    summary:
      "In-person checks of government photo ID for lawyers, notaries and realtors, wherever your client is.",
    action: "Book an ID check",
    isBookable: true,
    apiName: /identity verification/,
    details: {
      intro:
        "We meet your client, check their government photo ID in person and send you the record. Each firm we work for signs an agent agreement first.",
      uses: [
        "Lawyers and law firms",
        "Notaries public",
        "Realtors and brokerages",
      ],
      prepare: [
        "Your client's name, phone number and address",
        "Two pieces of your client's government ID, at least one with a photo",
        "Any form or instructions your firm wants us to follow",
      ],
      notes: [
        "Done as your agent under a written agreement, following Law Society of BC and FINTRAC rules.",
        "[What the firm receives after the check]",
      ],
    },
    price: "[Price]",
  },
  {
    // TODO(client): wording depends on the legal review. Do not offer
    // commissioning to the public until that is settled.
    id: "documents",
    slug: "affidavits",
    name: "Affidavits and declarations",
    icon: IconCertificate,
    page: {
      title: "Affidavits and declarations",
      metaDescription:
        "Need an affidavit or statutory declaration signed in Langley, Surrey or the Fraser Valley? Tell us what it is and we confirm how it can be done in BC.",
      questionIds: ["affidavit", "id"],
    },
    summary:
      "Tell us what you need signed. We confirm how it can be done in BC before we book anything.",
    action: "Ask about a document",
    isBookable: false,
    apiName: /affidavit|commission|declaration|oath|notari[sz]/,
    isMatchedFirst: true,
    details: {
      intro:
        "Tell us what the document is and who it's for. We confirm how it can be signed in BC before anything is booked.",
      uses: ["Affidavits", "Statutory declarations"],
      prepare: [
        "The document, not signed yet",
        "Who it's for and when they need it",
        "Two pieces of government ID, at least one with your photo",
      ],
      notes: [
        "[Who signs: Doorzy™ or a partner notary or lawyer]",
        "We don't certify true copies.",
      ],
    },
    price: "[Price]",
  },
  {
    // TODO(client): needs a BC security business licence. Remove if there is none.
    id: "security",
    slug: "security-guards",
    name: "Security guard services",
    icon: IconShieldCheck,
    page: {
      title: "Security guard services",
      metaDescription:
        "Security guards for events, construction sites, retail and residential buildings in Langley, Surrey and the Fraser Valley. Send your dates for a quote.",
      questionIds: ["payment", "where"],
    },
    summary:
      "Guards for events, job sites and retail. Send us the dates, hours and location for a quote.",
    action: "Request a quote",
    isBookable: false,
    apiName: /security/,
    details: {
      intro:
        "Guards for a night, a weekend or a whole project. Send the dates, hours and location, and we'll quote.",
      uses: ["Events", "Construction and job sites", "Retail", "Residential"],
      prepare: [
        "The dates and hours you need covered",
        "The address and the type of site",
        "How many guards you have in mind, if you know",
      ],
      notes: ["BC security business licence [Licence number]"],
    },
    price: "Quoted per job",
  },
]

/**
 * Group days have a page and a card like a service, but aren't booked or priced
 * as one, so they stay out of `services`.
 */
export const groupAppointments: Service = {
  id: "group-day",
  slug: "group-appointments",
  name: "Corporate and group appointments",
  icon: IconUsersGroup,
  page: {
    title: "Corporate and group appointments",
    metaDescription:
      "On-site fingerprinting and ID checks for whole teams in Langley, Surrey and the Fraser Valley. For employers, care homes, schools and security firms.",
    questionIds: ["groups", "travel-fee", "id"],
  },
  summary:
    "Need a whole team fingerprinted or checked? We set up on site for a day, so nobody has to travel.",
  action: "Plan a group day",
  isBookable: false,
  details: {
    intro:
      "Need a whole team fingerprinted or checked? We set up on site for a day, so nobody has to travel. Tell us how many people and where, and we'll plan the day with you.",
    uses: ["Employers", "Care homes", "Schools", "Security firms"],
    prepare: [
      "How many people are coming, and what each one needs",
      "The address and a few dates that work",
      "Two pieces of government ID for each person, at least one with a photo",
    ],
    notes: [
      "People can need different things, such as fingerprints for some and ID checks for others.",
    ],
  },
  price: "[Group price]",
}

/** Everything with its own page under /services/. */
export const servicePages: Service[] = [...services, groupAppointments]

/** Labels on a service's card. */
export const serviceCard = {
  view: "View service",
  quote: "Request a quote",
}

/** The button for a service that can't be booked online right now. */
export const askAboutService = "Ask about this service"

export const findService = (id: string | undefined) =>
  services.find((service) => service.id === id)

/** Other costs, shown with the price list. */
export const pricing = {
  travelFee: "[Travel fee]",
  rcmpFee:
    "Certified checks carry a $25 RCMP fee, waived for some applicants. It's paid on top of our price.",
  tax: "[GST included or added]",
}
