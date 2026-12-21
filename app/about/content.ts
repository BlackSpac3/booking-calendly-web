import { contact, site } from "@/content"

/** Copy used only on the About page. */
export const aboutPage = {
  meta: {
    title: "About us",
    description: `${site.name} is a mobile fingerprinting and ID verification team based in ${site.baseCity}, BC, visiting homes, offices and job sites across the ${site.region}.`,
  },
  header: {
    title: "Langley's mobile verification team",
    description:
      "We bring fingerprinting, ID checks and document help to your door, so nobody has to take a day off to get verified.",
  },
  story: {
    title: "Why we come to you",
    paragraphs: [
      "Getting fingerprinted usually means a trip to a storefront or a police office, and police offices often take prints on weekdays only. That's hard for seniors, busy families, shift workers and anyone who can't easily leave home.",
      "So we built the service around the doorstep. Each city gets set days, we confirm every request personally, and you know the full price before we arrive.",
      "[More of the founding story]",
    ],
  },
  person: {
    title: `Meet ${contact.person.name}`,
    bio: "[Short bio]",
    languagesLabel: "Languages",
  },
  values: {
    title: "How we work",
    items: [
      {
        title: "Discreet",
        description:
          "Your documents and details stay between you, us and the organization that asked for them.",
      },
      {
        title: "On time",
        description:
          "We confirm a time window and keep to it. If anything changes, we call you first.",
      },
      {
        title: "By the rules",
        description:
          "We only offer what we're allowed to do in BC, and we say so plainly when something needs a lawyer or notary.",
      },
    ],
  },
  facts: {
    foundedLabel: "Founded",
    areaLabel: "Where we go",
    baseLabel: "Based in",
  },
  privacy: {
    title: "How we handle your information",
    points: [
      "We collect only what we need to arrange and carry out your visit: your name, phone, email and city.",
      "We use it to contact you about this request and nothing else.",
      "[Where records are kept, and for how long]",
      "[Who to contact to see or delete your information]",
    ],
  },
  closing: {
    title: "Book a visit with us",
    description:
      "Tell us your city and the day that suits you. We'll confirm personally.",
  },
}
