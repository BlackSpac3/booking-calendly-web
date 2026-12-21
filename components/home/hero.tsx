import { IconBolt, IconCheck, IconMapPin } from "@tabler/icons-react"

import { home } from "@/app/(home)/content"
import { RidgeField } from "@/components/brand/ridge-field"
import { OpenDoor } from "@/components/brand/open-door"
import { Availability } from "@/components/sections/availability"
import { ButtonLink } from "@/components/site/button-link"
import { actions, bookUrgent, routes } from "@/content"

const chipClass =
  "absolute flex items-center gap-3 rounded-full border bg-background/85 py-2 pr-5 pl-2 text-sm font-medium whitespace-nowrap shadow-2xl shadow-black/20 backdrop-blur-md"
const chipIconClass =
  "panel-gold grid size-9 shrink-0 place-items-center rounded-full"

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
          <h1 className="mt-7 text-fade text-[clamp(3rem,7vw,5.75rem)] leading-[1.02] font-medium tracking-[-0.03em] motion-safe:animate-rise motion-safe:[animation-delay:70ms]">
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
          <p
            className={`${chipClass} top-[16%] left-0 motion-safe:animate-chip lg:-left-6`}
          >
            <span className={chipIconClass}>
              <IconCheck aria-hidden className="size-5" />
            </span>
            {hero.badges.verified}
          </p>
          <p
            className={`${chipClass} right-0 bottom-[17%] motion-safe:animate-chip motion-safe:[animation-delay:1.75s,5s]`}
          >
            <span className={chipIconClass}>
              <IconMapPin aria-hidden className="size-5" />
            </span>
            {hero.badges.mobile}
          </p>
        </div>
      </div>
    </section>
  )
}
