/** How long a visit takes per person. The booking summary shows it once it's filled in. */
const visitLength = "[Visit length]"

/** What to know before a visit. Shown on the home page and once a booking request is in. */
export const visit = {
  title: "Before your visit",
  bring: {
    title: "What to bring",
    items: [
      "Two pieces of government ID, at least one with your photo",
      "Any forms or fingerprint cards from the organization that asked",
      "A way to pay. Nothing is charged online",
    ],
  },
  length: {
    title: "How long",
    perPerson: visitLength,
    body: `Most visits take ${visitLength} per person. Booking for a group? Say how many people are coming so we can plan for everyone.`,
  },
}
