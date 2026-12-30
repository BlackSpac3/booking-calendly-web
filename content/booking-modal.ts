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
  review: {
    submit: "Review request",
    checking: "Checking…",
    /** What each line of the review is. */
    lines: {
      services: "Services",
      when: "When",
      viewerTime: "Your time",
      duration: "How long",
      address: "Address",
      people: "People",
    },
    /** "Mon, Jan 7 at 9:00 a.m., Vancouver time" */
    time: (time: string, zone: string) => `${time}, ${zone}`,
    changed: "Something changed. Check it once more before you send.",
    unsure:
      "We couldn't tell if your request arrived. Send it again and we'll make sure it's only booked once.",
    stillUnsure:
      "We still can't tell if your first request is booked. Call us and we'll check for you.",
    retry: "That didn't work. Try again.",
    callUs: "We can't take this online. Call us and we'll book it.",
    sendAgain: "Send again",
    restart: {
      ask: "Start a new request",
      warning: "Your first request may already be booked.",
      confirm: "Start a new one",
      cancel: "Keep this one",
    },
  },
  reference: "Your reference",
  submit: "Send request",
  done: "Done",
  notSure: "Not sure which one? Ask us",
  noServices:
    "Nothing can be booked online right now. Call or message us and we'll arrange it.",
  contact: "Send us a message",
  arranged: "Arranged with you directly",
  /** The details step shows each of these once it's known, and says what isn't. */
  price: (service: string, price: string) => `${service}: ${price}`,
  travelFee: (fee: string) => `Travel fee: ${fee}`,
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
    refused: "We arrange this group size with you directly. Call us to book.",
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
