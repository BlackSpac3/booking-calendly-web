/** Copy for the booking modal. Booking status and messages are in `@/content/booking`. */
export const bookingModal = {
  steps: {
    service: {
      title: "What do you need?",
      description: "Pick a service. Not sure? We'll help you work it out.",
    },
    city: {
      title: "Where should we come?",
      description: "Each city has its own days. Pick yours to see them.",
    },
    time: {
      title: "Pick a day and time",
      description: (city: string) => `Open visits in ${city}.`,
    },
    details: {
      title: "Your details",
      description:
        "This is a request. We'll contact you to confirm the visit before it's booked.",
    },
    review: {
      title: "Check your request",
      description: "The time isn't held until you send this.",
    },
  },
  progress: (step: number, total: number) => `Step ${step} of ${total}`,
  back: "Back",
  next: "Continue",
  change: "Change",
  submit: "Send request",
  done: "Done",
  notSure: {
    title: "Not sure yet",
    detail: "Tell us who asked for it in your notes",
  },
  arranged: "Arranged with you directly",
  /** The last step shows each of these once it's known, and says what isn't. */
  price: (price: string) => `Price: ${price}`,
  travelFee: (fee: string) => `Travel fee: ${fee}`,
  duration: (length: string) => `Takes ${length} per person`,
  costLater: "We confirm the price and any travel fee before your visit.",
  priceLater: "We confirm the price before your visit.",
  travelFeeLater: "We confirm any travel fee before your visit.",
  elsewhere: "Somewhere else? Ask us",
  goUrgent: "Can't wait? Request urgent",
  calendar: {
    label: "Day",
    previous: "Previous month",
    next: "Next month",
  },
  times: {
    title: "Available times",
    pickDay: "Pick a highlighted day to see its times.",
  },
  noDays: "No days are open here right now. Call us and we'll find one.",
  urgent: {
    title: "Urgent request",
    intro:
      "For deadlines that can't wait for your city's next day. Tell us when you need it by, and we'll call you.",
    submit: "Send urgent request",
  },
  paused: { title: "Bookings are paused" },
  loading: { title: "Book a visit", label: "Loading open days" },
  failed: {
    title: "We couldn't load the calendar",
    description: "Check your connection and try again, or call us to book.",
    retry: "Try again",
  },
}
