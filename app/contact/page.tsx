import { IconArrowRight } from "@tabler/icons-react"
import type { Metadata } from "next"

import { contactPage as page } from "@/app/contact/content"
import { ContactForm } from "@/components/forms/contact-form"
import { PageHeader } from "@/components/sections/page-header"
import { ButtonLink } from "@/components/site/button-link"
import { actions, cityList, contact, isPlaceholder, routes } from "@/content"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  ...page.meta,
  path: routes.contact,
})

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { topic } = await searchParams
  const details = [
    {
      label: page.details.phoneLabel,
      value: contact.phone.display,
      href: contact.phone.href,
    },
    {
      label: page.details.emailLabel,
      value: contact.email,
      href: isPlaceholder(contact.email)
        ? undefined
        : `mailto:${contact.email}`,
    },
    { label: page.details.hoursLabel, value: contact.hours },
    { label: page.details.locationLabel, value: contact.location },
    { label: page.details.areaLabel, value: cityList },
  ]
  return (
    <main>
      <PageHeader
        title={page.header.title}
        description={page.header.description}
      >
        <ButtonLink href={contact.phone.href} size="xl" className="mt-4">
          {actions.callNumber}
        </ButtonLink>
      </PageHeader>
      <div className="mx-auto grid max-w-272 items-start gap-4 px-5 pt-10 pb-24 sm:pt-12 lg:grid-cols-[1fr_1.5fr] lg:px-8 lg:pt-16 lg:pb-32">
        <aside className="flex flex-col gap-4">
          <section
            aria-labelledby="details-title"
            className="flex flex-col gap-6 rounded-3xl surface p-7 sm:p-9"
          >
            <h2
              id="details-title"
              className="text-2xl font-medium tracking-tight"
            >
              {page.details.title}
            </h2>
            <dl className="flex flex-col gap-5">
              {details.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dt className="text-sm text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="leading-relaxed">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-medium text-brand underline-offset-4 hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section
            aria-labelledby="ready-title"
            className="flex flex-col items-start gap-3 rounded-3xl panel-gold p-7 sm:p-9"
          >
            <h2
              id="ready-title"
              className="text-2xl font-medium tracking-tight"
            >
              {page.booking.title}
            </h2>
            <p className="text-panel-foreground/90">
              {page.booking.description}
            </p>
            <ButtonLink
              href={routes.book}
              variant="outline"
              className="dark mt-2 text-foreground"
            >
              {actions.book}
              <IconArrowRight data-icon="inline-end" className="size-4" />
            </ButtonLink>
          </section>
        </aside>
        <ContactForm topic={typeof topic === "string" ? topic : undefined} />
      </div>
    </main>
  )
}
