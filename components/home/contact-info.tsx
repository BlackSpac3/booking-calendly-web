import { home } from "@/app/(home)/content"
import { Reveal } from "@/components/motion/reveal"
import { ButtonLink } from "@/components/site/button-link"
import { actions, cityList, contact, isPlaceholder, routes } from "@/content"

const linkClass = "text-brand underline-offset-4 hover:underline"

/** The end of the home page: every way to reach Doorzy, and booking once more. */
export function ContactInfo() {
  const { contact: copy } = home
  const details = [
    {
      label: copy.phoneLabel,
      value: (
        <a href={contact.phone.href} className={linkClass}>
          {contact.phone.display}
        </a>
      ),
    },
    {
      label: copy.emailLabel,
      value: isPlaceholder(contact.email) ? (
        contact.email
      ) : (
        <a href={`mailto:${contact.email}`} className={linkClass}>
          {contact.email}
        </a>
      ),
    },
    { label: copy.hoursLabel, value: contact.hours },
    { label: copy.areaLabel, value: cityList },
  ]
  return (
    <section
      aria-labelledby="contact-title"
      className="mx-auto max-w-6xl px-5 pb-24 lg:px-8 lg:pb-32"
    >
      <Reveal className="grid gap-10 rounded-3xl surface p-7 sm:p-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-4">
          <h2
            id="contact-title"
            className="text-3xl leading-tight font-medium tracking-[-0.022em] sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="max-w-md leading-relaxed text-pretty text-muted-foreground">
            {copy.description}
          </p>
          <div className="mt-auto flex w-full flex-col gap-3 pt-4 sm:w-auto sm:flex-row">
            <ButtonLink href={routes.book} size="lg">
              {actions.bookAppointment}
            </ButtonLink>
            <ButtonLink href={routes.contact} variant="outline" size="lg">
              {copy.moreLink}
            </ButtonLink>
          </div>
        </div>
        <dl className="grid content-start gap-x-8 gap-y-6 sm:grid-cols-2">
          {details.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
