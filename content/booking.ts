import { contact } from "@/content/site"

/**
 * The on/off switch for bookings, and every message the booking flow shows.
 * Later `isOpen` and `pausedMessage` come from the admin.
 */
export const booking = {
  isOpen: true,
  openMessage: "Now booking home and office visits",
  pausedMessage:
    "Bookings are paused from [Start date] to [End date]. Urgent requests are still answered.",
  closedError:
    "Bookings are paused right now. Send an urgent request or call us instead.",
  dateError: "That day isn't open any more. Pick another.",
  /** Shown beside every form. TODO(client): confirm once the privacy policy is written. */
  privacyNote:
    "We use your details only to arrange this visit. [How long we keep them, and who sees them].",
  confirmNote: "We confirm every request personally.",
  /** Sent once a request is in. */
  received: {
    title: "Request received",
    body: "We've received your booking request. We'll contact you to confirm.",
  },
  urgentReceived: {
    title: "Urgent request received",
    body: "Someone will be in contact with you shortly.",
  },
  cancellationPolicy: "[Cancellation and rescheduling terms]",
  payment: "[Payment methods]. Nothing is charged online.",
  callInstead: `Prefer to talk? Call ${contact.person.name} on ${contact.phone.display}.`,
}
