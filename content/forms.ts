/** Labels, hints and messages shared by every form. */
export const forms = {
  fields: {
    firstName: "First name",
    lastName: "Last name",
    phone: "Phone",
    email: "Email",
    city: "City",
    service: "Service",
    servicePlaceholder: "Not sure yet",
    partySize: "Number of people",
    address: "Address or area",
    addressHint: "Optional. Helps us plan the route.",
    date: "Day",
    notes: "Anything we should know?",
    notesHint:
      "Optional. Which organization asked for prints, deadlines, access.",
    deadline: "What's your deadline?",
    need: "What do you need?",
    message: "Message",
    topic: "What's it about?",
    company: "Company or firm",
    optional: "Optional",
  },
  errors: {
    required: "Fill this in.",
    email: "Enter an email address like name@example.com.",
    phone: "Enter a phone number with at least 10 digits.",
    city: "Choose your city.",
    date: "Choose a day.",
    summary: "Some details are missing. Check the fields marked below.",
  },
  sending: "Sending…",
  /** Shown in development only, while forms use the mock store. */
  mockNote:
    "Mock mode: requests are saved on this computer and the emails appear on the admin page. Nothing is really sent.",
  mockAdminLink: "Open admin",
  sendAnother: "Send another",
}

/** Topics on the contact form. Service ids come from `services`. */
export const contactTopics = [
  { id: "general", label: "A general question" },
  { id: "fingerprinting", label: "Fingerprinting" },
  { id: "id-verification", label: "ID verification for a firm" },
  { id: "documents", label: "Affidavits and declarations" },
  { id: "security", label: "Security guard quote" },
  { id: "group-day", label: "A group day" },
  { id: "elsewhere", label: "A city not on the list" },
]
