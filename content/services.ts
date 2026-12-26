import {
  IconCertificate,
  IconFileSearch,
  IconFingerprint,
  IconId,
  IconShieldCheck,
  type Icon,
} from "@tabler/icons-react"

import { bookService, contactAbout } from "@/content/routes"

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
  /** Booked through the booking modal, or arranged through the Contact page. */
  isBookable: boolean
  /** Services page: what it is, who it's for and what to know. */
  details: {
    intro: string
    uses: string[]
    notes: string[]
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
    summary:
      "Prints taken at your home, office or job site. Tell us who asked for them and we'll confirm what your request needs.",
    action: "Book fingerprinting",
    isBookable: true,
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
      notes: [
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
    summary:
      "Criminal record checks and police certificates for work, immigration and licensing. We help you work out which one you need.",
    action: "Book a background check",
    isBookable: true,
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
      notes: [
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
    summary:
      "In-person checks of government photo ID for lawyers, notaries and realtors, wherever your client is.",
    action: "Book an ID check",
    isBookable: true,
    details: {
      intro:
        "We meet your client, check their government photo ID in person and send you the record. Each firm we work for signs an agent agreement first.",
      uses: [
        "Lawyers and law firms",
        "Notaries public",
        "Realtors and brokerages",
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
    summary:
      "Tell us what you need signed. We confirm how it can be done in BC before we book anything.",
    action: "Ask about a document",
    isBookable: false,
    details: {
      intro:
        "Tell us what the document is and who it's for. We confirm how it can be signed in BC before anything is booked.",
      uses: ["Affidavits", "Statutory declarations"],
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
    summary:
      "Guards for events, job sites and retail. Send us the dates, hours and location for a quote.",
    action: "Request a quote",
    isBookable: false,
    details: {
      intro:
        "Licensed guards for a night, a weekend or a whole project. Send the dates, hours and location, and we'll quote.",
      uses: ["Events", "Construction and job sites", "Retail", "Residential"],
      notes: ["BC security business licence [Licence number]"],
    },
    price: "Quoted per job",
  },
]

/** Where a service's main button goes. */
export const serviceAction = (service: Service) =>
  service.isBookable ? bookService(service.id) : contactAbout(service.id)

export const findService = (id: string | undefined) =>
  services.find((service) => service.id === id)

/** Other costs, shown with the price list. */
export const pricing = {
  travelFee: "[Travel fee]",
  rcmpFee:
    "Certified checks carry a $25 RCMP fee, waived for some applicants. It's paid on top of our price.",
  tax: "[GST included or added]",
}
