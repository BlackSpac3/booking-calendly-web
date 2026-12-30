/** How booking works, and the messages it shows. */
export const booking = {
  /** How far ahead people can look for a time, in days. */
  windowDays: 90,
  isOpen: true,
  pausedMessage:
    "Online booking is paused right now. Urgent requests are still answered.",
  closedError:
    "Bookings are paused right now. Send an urgent request or call us instead.",
  timeError: "That time was just taken. Go back and pick another.",
  /** Shown beside every form. TODO(client): confirm once the privacy policy is written. */
  privacyNote:
    "We use your details only to arrange this visit. [How long we keep them, and who sees them].",
  confirmNote: "We confirm every request personally.",
  /** Sent once a request is in. */
  received: {
    title: "Request received",
    body: "We've received your booking request. We'll contact you to confirm. It isn't booked until then.",
  },
  urgentReceived: {
    title: "Urgent request received",
    body: "Someone will be in contact with you shortly.",
  },
  cancellationPolicy: "[Cancellation and rescheduling terms]",
  payment: "[Payment methods]. Nothing is charged online.",
}
