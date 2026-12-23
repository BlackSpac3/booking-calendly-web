import { contact, site } from "@/content"

/** Copy used only on the home page. Shared copy comes from `@/content`. */
export const home = {
  meta: {
    description: site.description,
  },
  hero: {
    titleLines: ["Knock, knock.", "You're verified."],
    description: `Mobile fingerprinting, ID verification and document services across ${site.mainCity} and the ${site.region}. Pick your city, day and time, and we'll confirm.`,
    badges: {
      verified: "Identity verified",
      booked: "Appointment confirmed",
      prints: "Fingerprints taken",
      mobile: "At your doorstep",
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
          "Pick your city, a day and a time, then leave your name, phone and email.",
      },
      {
        title: "We confirm",
        description:
          "A person checks your request and contacts you to confirm the visit, price and travel fee.",
      },
      {
        title: "We arrive",
        description:
          "We come to your door. Have your ID and any forms ready, and we do the rest.",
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
          "Every city we serve has its own set days, so you know when we're nearby.",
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
    title: "Pick a time and we'll meet you there",
    description: `Send a request and ${contact.person.name} confirms it personally. If you have a deadline, say it's urgent.`,
  },
}
