/** Copy for the admin page (the client's view). */
export const adminPage = {
  meta: { title: "Admin" },
  title: "Admin",
  mockNote:
    "Mock admin: no login, and everything is saved on this computer only. The real version needs a sign-in before launch.",
  viewSite: "View site",
  booking: {
    title: "Book now switch",
    description:
      "Turn online booking on or off, and write the message customers see while it's off. Add dates to close bookings for a set period automatically.",
    openLabel: "Bookings open",
    messageLabel: "Message while bookings are off",
    fromLabel: "Closed from",
    toLabel: "Closed until",
    datesHint:
      "Optional. Bookings close on these days even if the switch is on.",
    statusOpen: "Customers can book now.",
    statusClosed: "Bookings are off. Customers see your message.",
    save: "Save",
  },
  schedule: {
    title: "Cities, days and times",
    description:
      "Choose which days you're in each city and your hours there. Locked cities keep the same days every week.",
    cityColumn: "City",
    fixedLabel: "Locked",
    startLabel: "From",
    endLabel: "Until",
    save: "Save schedule",
  },
  requests: {
    title: "Requests",
    empty: "No requests yet. Send one with Book now or from the Contact page.",
    kinds: { visit: "Booking", urgent: "Urgent", message: "Message" },
    statuses: {
      pending: "Pending",
      confirmed: "Confirmed",
      declined: "Declined",
      completed: "Completed",
      cancelled: "Cancelled",
    },
    statusLabel: "Status",
    update: "Update",
    received: "Received",
    emailNote: "Confirming or declining a booking emails the customer.",
  },
  outbox: {
    title: "Emails sent",
    description: "Mock outbox. Each email below would have been sent for real.",
    empty: "No emails yet.",
    to: "To",
  },
  reset: {
    label: "Reset demo data",
    description:
      "Clears requests and emails, and restores the starting schedule.",
  },
}
