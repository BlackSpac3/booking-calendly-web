import { IconPhone } from "@tabler/icons-react"

import { GridBackdrop } from "@/components/brand/grid-backdrop"
import { Reveal } from "@/components/motion/reveal"
import { ButtonLink } from "@/components/site/button-link"
import { actions, contact, routes } from "@/content"

const tiles: [number, number][] = [
  [-8, 1],
  [-7, 1],
  [-6, 4],
  [-4, 0],
  [4, 5],
  [5, 2],
  [6, 2],
  [8, 4],
]

/** The gold panel that closes a page: book online or call. */
export function ClosingCta({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <section
      aria-labelledby="closing-title"
      className="mx-auto max-w-6xl px-5 pb-24 lg:px-8 lg:pb-32"
    >
      <Reveal
        variant="scale"
        className="relative isolate flex flex-col items-center gap-5 overflow-hidden rounded-3xl panel-gold px-6 py-16 text-center sm:py-24"
      >
        <GridBackdrop tiles={tiles} isLive className="-z-10" />
        <h2
          id="closing-title"
          className="max-w-xl text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl"
        >
          {title}
        </h2>
        <p className="max-w-md leading-relaxed text-pretty text-panel-foreground/90 sm:text-lg">
          {description}
        </p>
        <div className="mt-4 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink
            href={routes.book}
            variant="outline"
            size="xl"
            className="dark text-foreground"
          >
            {actions.book}
          </ButtonLink>
          <ButtonLink
            href={contact.phone.href}
            variant="ghost"
            size="xl"
            className="text-panel-foreground hover:bg-panel-chip"
          >
            <IconPhone className="size-4.5" />
            {actions.callNumber}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}
