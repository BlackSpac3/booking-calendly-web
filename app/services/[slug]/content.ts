/** Headings shared by every service's page. What each service is sits in `@/content/services`. */
export const servicePageCopy = {
  back: "All services",
  priceLabel: "Price:",
  usesTitle: "Used for",
  notesTitle: "Good to know",
  areas: {
    title: "Where we go",
    description: (cities: string) => `We come to you in ${cities}.`,
    link: "See the days for your city",
  },
  questionsTitle: "Common questions",
  closing: {
    title: "Ready when you are",
    description:
      "Send a request online and we'll confirm it personally, or call and we'll help you work out what you need.",
  },
}
