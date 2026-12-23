import {
  IconBolt,
  IconCalendarCheck,
  IconCheck,
  IconFingerprint,
  IconMapPin,
} from "@tabler/icons-react"

import { home } from "@/app/(home)/content"
import { RidgeField } from "@/components/brand/ridge-field"
import { OpenDoor } from "@/components/brand/open-door"
import { Availability } from "@/components/sections/availability"
import { ButtonLink } from "@/components/site/button-link"
import { actions, bookUrgent, routes } from "@/content"

const chipClass =
  "absolute flex items-center gap-2 rounded-full border bg-background/85 py-1.5 pr-4 pl-1.5 text-xs sm:gap-3 sm:py-2 sm:pr-5 sm:pl-2 sm:text-sm font-medium whitespace-nowrap shadow-2xl shadow-black/20 backdrop-blur-md motion-safe:animate-chip"
const chipIconClass =
  "panel-gold grid size-7 shrink-0 sm:size-9 place-items-center rounded-full"

/** Tags around the door. Placed to keep the doorway itself clear. */
const chips = [
  {
    badge: "verified",
    Icon: IconCheck,
    className: "top-[3%] left-0 lg:top-[10%] lg:-left-6",
  },
  {
    badge: "booked",
    Icon: IconCalendarCheck,
    className:
      "top-[20%] right-0 lg:top-[25%] motion-safe:[animation-delay:1.25s,3.5s] lg:-right-4",
  },
  {
    badge: "prints",
    Icon: IconFingerprint,
    className:
      "bottom-[2%] left-0 motion-safe:[animation-delay:1.5s,4.25s] lg:bottom-[20%] lg:-left-6 xl:bottom-[32%] xl:-left-10",
  },
  {
    badge: "mobile",
    Icon: IconMapPin,
    className:
      "right-0 bottom-[12%] lg:bottom-[15%] motion-safe:[animation-delay:1.75s,5s]",
  },
] as const

export function Hero() {
  const { hero } = home
  return (
    // Pulled up so the ridge field runs behind the clear header.
    <section className="relative isolate -mt-19 overflow-hidden px-5 pt-32 pb-16 lg:px-8 lg:pt-28 lg:pb-20">
      <div className="mx-auto grid max-w-272 items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <div className="flex flex-col items-start">
          <div className="motion-safe:animate-rise">
            <Availability />
          </div>
          <h1 className="mt-7 text-fade text-[clamp(3rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.03em] motion-safe:animate-rise motion-safe:[animation-delay:70ms]">
            {hero.titleLines.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground motion-safe:animate-rise motion-safe:[animation-delay:140ms]">
            {hero.description}
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 motion-safe:animate-rise motion-safe:[animation-delay:210ms] sm:w-auto sm:flex-row">
            <ButtonLink href={routes.book} size="xl">
              {actions.book}
            </ButtonLink>
            <ButtonLink href={bookUrgent} variant="outline" size="xl">
              <IconBolt className="size-4.5 text-brand" />
              {actions.urgent}
            </ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:w-full lg:max-w-none xl:w-[calc(100%+2.5rem)]">
          {/* Centred on the door: the arch centre is 44.6% down the image. */}
          <RidgeField className="top-[44.6%] left-1/2 -z-20 w-[400%]" />
          <div
            aria-hidden
            className="glow absolute -inset-[18%] -z-10 motion-safe:animate-breathe"
          />
          <OpenDoor />
          {chips.map(({ badge, Icon, className }) => (
            <p key={badge} className={`${chipClass} ${className}`}>
              <span className={chipIconClass}>
                <Icon aria-hidden className="size-4 sm:size-5" />
              </span>
              {home.hero.badges[badge]}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
