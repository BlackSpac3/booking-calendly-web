import { contact, site } from "@/content"

/** Copy used only on the Contact page. */
export const contactPage = {
  meta: {
    title: "Contact us",
    description: `Call, email or message ${site.name} about mobile fingerprinting, background checks and identity verification. We visit by appointment across ${site.mainCity} and the ${site.region}.`,
  },
  header: {
    title: "Talk to us",
    description: `Questions, quotes or a city that isn't on our list. ${contact.person.name} replies personally.`,
  },
  details: {
    title: "Reach us directly",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Hours",
    areaLabel: "Where we go",
    locationLabel: "Where we are",
    addressLabel: "Address",
  },
  form: {
    title: "Send a message",
    submit: "Send message",
    sent: {
      title: "Message sent",
      body: "Thanks. We'll reply by phone or email soon.",
    },
  },
  booking: {
    title: "Ready to book?",
    description: "Skip the back and forth. Pick a service, city and time.",
  },
}
