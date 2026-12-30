import { site } from "@/content"

/** Copy used only on the home page. Shared copy comes from `@/content`. */
export const home = {
  meta: {
    description: site.description,
  },
  hero: {
    title: "Professional mobile fingerprinting and verification services",
    description:
      "Serving Langley, Surrey and the surrounding communities. We come to your home, office or workplace.",
    urgent: "On a deadline? Request urgent",
    /** Labels on the artwork. */
    badges: {
      verified: "Identity Verified",
      booked: "Appointment Confirmed",
    },
  },
  areas: {
    title: "When are we in your city?",
    description: "Pick your city to see its open days and times.",
    cityLabel: "Your city",
    seeDays: (city: string) => `See open days in ${city}`,
    elsewhere: "Somewhere else? Ask us",
    /** Shown when the list of cities isn't available. */
    noCities: "Call or message us, and we'll tell you when we're nearby.",
  },
  services: {
    title: "Our services",
    description: "All done at your home, office or job site.",
    moreLink: "See all services and prices",
  },
  howItWorks: {
    title: "How to book",
    steps: [
      {
        title: "Select your service",
        description:
          "Choose what you need. Not sure? Tell us who asked for it.",
      },
      {
        title: "Select your city",
        description: "Pick where you are, and we come to your address.",
      },
      {
        title: "Choose a date and time",
        description:
          "See the open days and times for your city, then pick one.",
      },
      {
        title: "Send your request",
        description:
          "Leave your details and check them. A person confirms the visit, price and travel fee.",
      },
    ],
  },
  reasons: {
    title: `Why book with ${site.name}`,
    items: [
      {
        title: "We travel to your address",
        description:
          "Home, office, care home or job site. No line-up, and no drive to Surrey.",
      },
      {
        title: "Based in BC",
        description:
          "We plan our days city by city, so you can see when we're nearby.",
      },
      {
        title: "One visit, several needs",
        description:
          "Fingerprints for one person and an ID check for another can share an appointment.",
      },
      {
        title: "Clear pricing",
        description:
          "One price per service. You know the total, travel included, before we set out.",
      },
    ],
  },
  questions: {
    title: "Common questions",
    ids: [
      "appointment",
      "where",
      "days",
      "id",
      "results",
      "groups",
      "payment",
      "not-sure",
      "urgent",
      "travel-fee",
    ],
  },
  contact: {
    title: "Contact us",
    description:
      "Book online, or call or email and we'll help you work out what you need.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Hours",
    areaLabel: "Where we go",
    moreLink: "Send us a message",
  },
}
