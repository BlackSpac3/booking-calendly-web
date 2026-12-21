import { contact } from "@/content"

/** Copy used only on the Contact page. */
export const contactPage = {
  meta: {
    title: "Contact us",
    description:
      "Call, email or message Doorzy BC about mobile fingerprinting and ID verification. We come to you by appointment across Langley and the Fraser Valley.",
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
    description: "Skip the back and forth. Pick your city and day.",
  },
}
