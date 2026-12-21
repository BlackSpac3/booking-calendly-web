import { IconCalendarOff, IconPhone } from "@tabler/icons-react"
import type { Metadata } from "next"
import Link from "next/link"

import { bookPage as page } from "@/app/book/content"
import { BookingForm } from "@/components/forms/booking-form"
import { UrgentForm } from "@/components/forms/urgent-form"
import { PageHeader } from "@/components/sections/page-header"
import { ButtonLink } from "@/components/site/button-link"
import {
  actions,
  booking,
  bookUrgent,
  contact,
  routes,
  serviceAreas,
  visit,
} from "@/content"
import { getLiveBooking } from "@/lib/live-booking"
import { cn } from "@/lib/utils"

export const metadata: Metadata = page.meta

const param = (value: string | string[] | undefined) =>
  typeof value === "string" ? value : undefined

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const [query, live] = await Promise.all([searchParams, getLiveBooking()])
  const city = param(query.city)
  // While bookings are paused, only the urgent form is offered.
  const isUrgent = !live.isOpen || param(query.request) === "urgent"
  const tabs = [
    { label: page.tabs.visit, href: routes.book, isCurrent: !isUrgent },
    { label: page.tabs.urgent, href: bookUrgent, isCurrent: isUrgent },
  ]

  return (
    <main>
      <PageHeader
        title={live.isOpen ? page.header.title : page.paused.title}
        description={live.isOpen ? page.header.description : undefined}
      >
        {!live.isOpen && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-3xl border bg-secondary px-4 py-2 text-sm"
          >
            <IconCalendarOff
              aria-hidden
              className="size-4 shrink-0 text-brand"
            />
            {live.pausedMessage}
          </p>
        )}
      </PageHeader>

      <div className="mx-auto grid max-w-272 items-start gap-4 px-5 pb-24 lg:grid-cols-[1.6fr_1fr] lg:px-8 lg:pb-32">
        <div className="flex flex-col gap-4">
          {live.isOpen && (
            <nav
              aria-label={page.tabs.label}
              className="grid grid-cols-2 gap-1 self-start rounded-full border bg-muted p-1"
            >
              {tabs.map((tab) => (
                <Link
                  key={tab.href}
                  href={tab.href}
                  scroll={false}
                  aria-current={tab.isCurrent ? "page" : undefined}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-center text-sm font-medium transition-colors",
                    tab.isCurrent
                      ? "bg-background shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                </Link>
              ))}
            </nav>
          )}
          {isUrgent ? (
            <UrgentForm city={city} />
          ) : (
            <BookingForm
              areas={live.areas}
              blocked={live.blocked}
              city={city}
              date={param(query.date)}
              service={param(query.service)}
            />
          )}
          {serviceAreas.isSample && !isUrgent && (
            <p className="text-sm text-muted-foreground">
              {serviceAreas.sampleNote}
            </p>
          )}
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <section
            aria-labelledby="bring-title"
            className="flex flex-col gap-4 rounded-3xl surface p-7"
          >
            <h2 id="bring-title" className="text-lg font-medium tracking-tight">
              {visit.bring.title}
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
              {visit.bring.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <div className="flex flex-col gap-4 rounded-3xl surface p-7 text-sm">
            <div className="flex flex-col gap-1">
              <h3 className="font-medium">{page.aside.paymentTitle}</h3>
              <p className="leading-relaxed text-muted-foreground">
                {booking.payment}
              </p>
            </div>
            <div className="flex flex-col gap-1 border-t pt-4">
              <h3 className="font-medium">{page.aside.cancellationTitle}</h3>
              <p className="leading-relaxed text-muted-foreground">
                {booking.cancellationPolicy}
              </p>
            </div>
          </div>
          <section
            aria-labelledby="call-title"
            className="flex flex-col items-start gap-3 rounded-3xl panel-gold p-7"
          >
            <h2 id="call-title" className="text-lg font-medium tracking-tight">
              {page.aside.callTitle}
            </h2>
            <p className="text-sm leading-relaxed text-panel-foreground/90">
              {booking.callInstead}
            </p>
            <ButtonLink
              href={contact.phone.href}
              variant="outline"
              className="dark mt-1 text-foreground"
            >
              <IconPhone className="size-4" />
              {actions.callNumber}
            </ButtonLink>
          </section>
        </aside>
      </div>
    </main>
  )
}
