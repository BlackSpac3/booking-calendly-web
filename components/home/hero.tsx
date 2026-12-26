import { IconBolt, IconPhone } from "@tabler/icons-react"

import { home } from "@/app/(home)/content"
import { OpenDoor } from "@/components/brand/open-door"
import { Availability } from "@/components/sections/availability"
import { ButtonLink } from "@/components/site/button-link"
import { SiteLink } from "@/components/site/site-link"
import { actions, bookUrgent, contact, routes } from "@/content"
import { getLiveBooking } from "@/lib/live-booking"

/** What Doorzy does, where, and how to book. Short, so the services show below it. */
export async function Hero() {
  const { hero } = home
  const live = await getLiveBooking()
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-12 lg:grid-cols-[1fr_auto] lg:px-8 lg:pt-8 lg:pb-10">
      <div className="flex flex-col items-start motion-safe:animate-rise">
        {/* While bookings are on, the buttons say enough. */}
        {!live.isOpen && (
          <div className="mb-6">
            <Availability />
          </div>
        )}
        <h1 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
          {hero.title}
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {hero.description}
        </p>
        <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={routes.book} size="xl">
            {actions.bookAppointment}
          </ButtonLink>
          <ButtonLink href={contact.phone.href} variant="outline" size="xl">
            <IconPhone aria-hidden className="size-4.5 text-brand" />
            {contact.phone.display}
          </ButtonLink>
        </div>
        <SiteLink
          href={bookUrgent}
          className="mt-4 flex items-center gap-1.5 py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          <IconBolt aria-hidden className="size-4.5 text-brand" />
          {hero.urgent}
        </SiteLink>
      </div>
      {/* TODO(client): replace with a real photo of a visit once there is one. */}
      <OpenDoor className="hidden w-xs lg:block" />
    </section>
  )
}
