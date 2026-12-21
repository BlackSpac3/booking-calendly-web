import { contact, site } from "@/content/site"

type Fields = Record<string, string>

const signOff = `${contact.person.name}\n${site.name}\n${contact.phone.display}`

/** Every email the site sends. `fields` are the form values. */
export const emails = {
  visitReceived: (f: Fields) => ({
    subject: "We've received your booking request",
    body: `Hi ${f.firstName},\n\nWe've received your booking request for ${f.dateLabel} in ${f.city}. We'll contact you to confirm.\n\n${signOff}`,
  }),
  urgentReceived: (f: Fields) => ({
    subject: "Urgent request received",
    body: `Hi ${f.firstName},\n\nWe've received your urgent request. Someone will be in contact with you shortly.\n\n${signOff}`,
  }),
  visitConfirmed: (f: Fields) => ({
    subject: "Your visit is confirmed",
    body: `Hi ${f.firstName},\n\nYour visit on ${f.dateLabel} in ${f.city} is confirmed. Please have two pieces of government ID ready, at least one with your photo.\n\n${signOff}`,
  }),
  visitDeclined: (f: Fields) => ({
    subject: "About your booking request",
    body: `Hi ${f.firstName},\n\nWe can't make ${f.dateLabel} work. We'll call you to find another day.\n\n${signOff}`,
  }),
  /** Alert to Doorzy for any new request or message. */
  newRequestAlert: (kind: string, f: Fields) => ({
    subject: `New ${kind}: ${f.firstName} ${f.lastName ?? ""}`.trim(),
    body: Object.entries(f)
      .filter(([, value]) => value)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n"),
  }),
}
