/** How booking works, and the messages it shows. */
export const booking = {
  /** How far ahead people can look for a time, in days. */
  windowDays: 90,
  pausedMessage:
    "Online booking is paused right now. Urgent requests are still answered.",
  timeError: "That time was just taken. Pick another.",
  /** Shown beside every form. TODO(client): confirm once the privacy policy is written. */
  privacyNote:
    "We use your details only to arrange this visit. [How long we keep them, and who sees them].",
  /** Sent once a request is in. */
  received: {
    title: "Request received, pending confirmation",
    body: "We've held this time for you. We'll contact you to confirm.",
  },
  urgentReceived: {
    title: "Urgent request received",
    body: "Someone will be in contact with you shortly.",
  },
  cancellationPolicy: "[Cancellation and rescheduling terms]",
  payment: "[Payment methods]. Nothing is charged online.",
}
