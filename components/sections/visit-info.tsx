import { IconClock, IconId } from "@tabler/icons-react"

import { RevealGroup, RevealItem } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"
import { visit } from "@/content"

export function VisitInfo() {
  return (
    <section
      aria-labelledby="visit-title"
      className="mx-auto max-w-6xl px-5 pt-24 lg:px-8 lg:pt-32"
    >
      <SectionHeading id="visit-title">{visit.title}</SectionHeading>
      <RevealGroup className="mt-12 grid gap-3 sm:gap-4 lg:grid-cols-[1.4fr_1fr]">
        <RevealItem className="flex flex-col gap-5 rounded-3xl surface p-7 sm:p-9">
          <h3 className="flex items-center gap-3 text-xl font-medium tracking-tight">
            <IconId aria-hidden stroke={1.5} className="size-8 text-brand" />
            {visit.bring.title}
          </h3>
          <ul className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
            {visit.bring.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                />
                {item}
              </li>
            ))}
          </ul>
        </RevealItem>
        <RevealItem className="flex flex-col gap-5 rounded-3xl surface p-7 sm:p-9">
          <h3 className="flex items-center gap-3 text-xl font-medium tracking-tight">
            <IconClock aria-hidden stroke={1.5} className="size-8 text-brand" />
            {visit.length.title}
          </h3>
          <p className="leading-relaxed text-muted-foreground">
            {visit.length.body}
          </p>
        </RevealItem>
      </RevealGroup>
    </section>
  )
}
