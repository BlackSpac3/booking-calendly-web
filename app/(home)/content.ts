import { contact, site } from "@/content"

/** Copy used only on the home page. Shared copy comes from `@/content`. */
export const home = {
  meta: {
    description: site.description,
  },
  hero: {
    titleLines: ["Verified.", "At your door."],
    description: `Mobile fingerprinting, ID verification and document services across ${site.baseCity} and the ${site.region}. Pick your city, pick your day, and we'll confirm.`,
    badges: {
      verified: "Identity verified",
      mobile: "We come to you",
    },
  },
  uses: {
    label: "What we're booked for",
  },
  areas: {
    title: "When are we in your city?",
    description:
      "We visit each city on set days. Pick yours to see when we're next there.",
  },
  services: {
    title: "Everything you need verified, in one visit",
    description:
      "Prints, ID checks and paperwork, handled at your home, office or job site.",
    moreLink: "See all services and prices",
  },
  howItWorks: {
    title: "How it works",
    steps: [
      {
        title: "Request",
        description:
          "Pick your city and one of its days, then leave your name, phone and email.",
      },
      {
        title: "We confirm",
        description:
          "A person checks your request and contacts you to set the time, price and travel fee.",
      },
      {
        title: "We arrive",
        description:
          "We come to your door. Have your ID and any forms ready, and we do the rest.",
      },
    ],
  },
  reasons: {
    title: "Why book with Doorzy",
    items: [
      {
        title: "We come to you",
        description:
          "Home, office, care home or job site. No line-up, and no drive to Surrey.",
      },
      {
        title: "Based in Langley",
        description:
          "Langley has its own fixed days every week. Nearby cities have theirs.",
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
  closing: {
    title: "Tell us your city and we'll set your day",
    description: `Send a request and ${contact.person.name} confirms it personally. If you have a deadline, say it's urgent.`,
  },
}
