/** Labels, hints and messages shared by every form. */
export const forms = {
  fields: {
    legalName: "Full legal name",
    legalNameHint: "As it appears on your ID",
    preferredName: "Name we should use",
    visitAddress: "Visit address",
    visitAddressHint: "Unit, street and city",
    firstName: "First name",
    lastName: "Last name",
    phone: "Phone",
    email: "Email",
    city: "City",
    cityPlaceholder: "Choose a city",
    service: "Service",
    partySize: "Number of people",
    address: "Address or area",
    date: "Day and time",
    notes: "Anything we should know?",
    notesHint: "Who asked for the check, parking, or which door to use.",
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
    phone: "Enter a phone number like 604 555 0101.",
    tooLong: "This is too long. Shorten it a little.",
    summary: "Some details need fixing. Check the fields marked below.",
    busy: "Too many tries just now. Wait a minute, then send again.",
    unsure:
      "We couldn't tell if that was sent. You can send it again, or call us.",
  },
  sending: "Sending…",
  sendAnother: "Send another",
  /** How answers are labelled in the emails Doorzy gets. */
  enquiry: {
    urgentService: "Urgent request",
    neededBy: "Needed by",
    phone: "Phone",
    city: "City",
  },
}

/** Topics on the contact form. Service ids come from `services`. */
export const contactTopics = [
  { id: "general", label: "A general question" },
  { id: "fingerprinting", label: "Fingerprinting" },
  { id: "background-checks", label: "Background checks and clearances" },
  { id: "id-verification", label: "Identity verification for a firm" },
  { id: "documents", label: "Affidavits and declarations" },
  { id: "security", label: "Security guard quote" },
  { id: "group-day", label: "A group day" },
  { id: "elsewhere", label: "A city not on the list" },
]
