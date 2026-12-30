/** Copy for the booking modal. Booking status and messages are in `@/content/booking`. */
export const bookingModal = {
  steps: {
    service: {
      title: "What do you need?",
      description: "Pick one service, or a few for the same visit.",
    },
    city: {
      title: "Where should we come?",
      description: "Pick your city to see its open days.",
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
  notSure: "Not sure which one? Ask us",
  noServices:
    "Nothing can be booked online right now. Call or message us and we'll arrange it.",
  contact: "Send us a message",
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
  people: {
    label: "How many people?",
    fewer: "One fewer person",
    more: "One more person",
    invalid: "Enter a whole number, such as 2.",
    needed: "Fix the number of people to see the open days.",
  },
  timezone: {
    label: "Show times in",
    /** "Vancouver time (visit time)" */
    visitTime: (zone: string) => `${zone} (visit time)`,
    refused: "Pick another timezone.",
    /** Above the times, when they're shown in two timezones. */
    both: (visit: string, viewer: string) =>
      `Visit times are ${visit}. Your times are ${viewer}.`,
  },
  times: {
    title: "Available times",
    pickDay: "Pick a highlighted day to see its times.",
    loading: "Loading open days",
    failed: "We couldn't load the times.",
    noDays: (month: string) => `No open days in ${month}.`,
    seeMonth: (month: string) => `See ${month}`,
  },
  urgent: {
    title: "Urgent request",
    intro:
      "For deadlines that can't wait for your city's next day. Tell us when you need it by, and we'll call you.",
    submit: "Send urgent request",
  },
  paused: { title: "Bookings are paused" },
  loading: { title: "Book a visit", label: "Loading" },
  failed: {
    title: "We couldn't load booking",
    description: "Check your connection and try again, or call us to book.",
    retry: "Try again",
  },
}
