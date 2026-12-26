import {
  IconBolt,
  IconCalendarCheck,
  IconCheck,
  IconPhone,
} from "@tabler/icons-react"

import { home } from "@/app/(home)/content"
import { OpenDoor } from "@/components/brand/open-door"
import { RidgeField } from "@/components/brand/ridge-field"
import { Availability } from "@/components/sections/availability"
import { ButtonLink } from "@/components/site/button-link"
import { SiteLink } from "@/components/site/site-link"
import { actions, bookUrgent, contact, routes } from "@/content"
import { getLiveBooking } from "@/lib/live-booking"

const chips = [
  { badge: "verified", Icon: IconCheck, className: "top-[8%] -left-8" },
  {
    badge: "booked",
    Icon: IconCalendarCheck,
    className: "-right-4 bottom-[4%] motion-safe:[animation-delay:1.95s]",
  },
] as const

/** What Doorzy does, where, and how to book. */
export async function Hero() {
  const { hero } = home
  const live = await getLiveBooking()
  return (
    // Pulled up by the header's height, so the ridge field runs behind it.
    <section className="relative isolate -mt-18 overflow-hidden pt-18">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-16 pb-24 lg:grid-cols-[1fr_auto] lg:gap-16 lg:px-8 lg:pt-24 lg:pb-32">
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
        <div className="relative hidden w-xs lg:block">
          {/* Centred on the door: the arch centre is 44.6% down the image. */}
          <RidgeField className="top-[44.6%] left-1/2 -z-10 w-[400%]" />
          <OpenDoor />
          {chips.map(({ badge, Icon, className }) => (
            <p
              key={badge}
              className={`absolute flex items-center gap-2 rounded-full border bg-background/85 py-1.5 pr-4 pl-1.5 text-sm font-medium whitespace-nowrap shadow-xl shadow-black/10 backdrop-blur-md motion-safe:animate-chip ${className}`}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full panel-gold">
                <Icon aria-hidden className="size-4" />
              </span>
              {hero.badges[badge]}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
