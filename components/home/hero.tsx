import { IconBolt, IconCheck, IconMapPin } from "@tabler/icons-react"

import { home } from "@/app/(home)/content"
import { GridBackdrop } from "@/components/brand/grid-backdrop"
import { OpenDoor } from "@/components/brand/open-door"
import { Availability } from "@/components/sections/availability"
import { ButtonLink } from "@/components/site/button-link"
import { actions, bookUrgent, routes } from "@/content"

const tiles: [number, number][] = [
  [-10, 2],
  [-9, 2],
  [-6, 1],
  [-2, 2],
  [-2, 9],
  [-1, 3],
  [2, 2],
  [8, 2],
  [9, 4],
  [9, 5],
  [-10, 10],
  [8, 10],
]

const chipClass =
  "absolute flex items-center gap-3 rounded-full border bg-background/85 py-2 pr-5 pl-2 text-sm font-medium whitespace-nowrap shadow-2xl shadow-black/20 backdrop-blur-md"
const chipIconClass =
  "panel-gold grid size-9 shrink-0 place-items-center rounded-full"

export function Hero() {
  const { hero } = home
  return (
    // Pulled up so the grid runs behind the clear header.
    <section className="relative isolate -mt-19 overflow-hidden px-5 pt-32 pb-16 lg:px-8 lg:pt-28 lg:pb-20">
      <GridBackdrop
        tiles={tiles}
        className="-z-10 mask-[linear-gradient(black_45%,transparent_90%)]"
      />
      <div className="mx-auto grid max-w-272 items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <div className="flex flex-col items-start">
          <Availability />
          <h1 className="mt-7 text-fade text-[clamp(3rem,7vw,5.75rem)] leading-[1.02] font-medium tracking-[-0.03em]">
            {hero.titleLines.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
            {hero.description}
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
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
          <div aria-hidden className="glow absolute -inset-[18%] -z-10" />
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
            className={`${chipClass} right-0 bottom-[17%] motion-safe:animate-chip motion-safe:[animation-delay:2.15s]`}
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
