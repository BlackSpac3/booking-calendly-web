/** Copy used only on the Book page. Booking status and messages are in `@/content/booking`. */
export const bookPage = {
  meta: {
    title: "Book a visit",
    description:
      "Request a mobile fingerprinting or ID verification visit in Langley and the Fraser Valley. Pick your city and day, and we confirm the time and price.",
  },
  header: {
    title: "Book a visit",
    description:
      "Pick your city and day, and leave your details. We'll contact you to confirm the time and price.",
  },
  tabs: {
    label: "Type of request",
    visit: "Book a visit",
    urgent: "Urgent request",
  },
  steps: {
    where: "Where and when",
    what: "What you need",
    who: "Your details",
  },
  chooseCityFirst: "Choose your city to see its next open days.",
  submit: "Send request",
  urgent: {
    intro:
      "For deadlines that can't wait for your city's next day. Tell us when you need it by, and we'll call you.",
    submit: "Send urgent request",
  },
  paused: {
    title: "Bookings are paused",
    urgentNote: "Urgent requests are still answered.",
  },
  aside: {
    paymentTitle: "Payment",
    cancellationTitle: "Changing or cancelling",
    callTitle: "Rather call?",
  },
}
