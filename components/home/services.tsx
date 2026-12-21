import { IconArrowRight } from "@tabler/icons-react"

import { home } from "@/app/(home)/content"
import { PrintDoor } from "@/components/brand/print-door"
import {
  Reveal,
  RevealGroup,
  RevealItem,
  ScanReveal,
} from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"
import { ButtonLink } from "@/components/site/button-link"
import { SiteLink } from "@/components/site/site-link"
import { routes, serviceAction, services } from "@/content"

export function Services() {
  const [featured, ...others] = services
  return (
    <section
      aria-labelledby="services-title"
      className="relative isolate overflow-hidden px-5 py-24 lg:px-8 lg:py-32"
    >
      <div
        aria-hidden
        className="glow absolute inset-x-0 -top-48 -z-10 mx-auto h-96 max-w-5xl motion-safe:animate-breathe"
      />
      <SectionHeading
        id="services-title"
        description={home.services.description}
      >
        {home.services.title}
      </SectionHeading>
      <RevealGroup className="mx-auto mt-12 grid max-w-272 gap-3 sm:gap-4 lg:grid-cols-6">
        <RevealItem
          as="article"
          variant="scale"
          className="relative isolate flex flex-col items-start gap-8 overflow-hidden rounded-3xl panel-gold p-7 sm:p-10 lg:col-span-4 lg:min-h-112"
        >
          <ul className="flex flex-wrap gap-2">
            {featured.details.uses.slice(0, 6).map((use) => (
              <li
                key={use}
                className="rounded-full bg-panel-chip px-3.5 py-1.5 text-sm"
              >
                {use}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-3">
            <h3 className="text-3xl font-medium tracking-tight sm:text-4xl">
              {featured.name}
            </h3>
            <p className="max-w-lg leading-relaxed text-panel-foreground/90">
              {featured.summary}
            </p>
          </div>
          <ButtonLink
            href={serviceAction(featured)}
            variant="outline"
            size="lg"
            className="dark text-foreground"
          >
            {featured.action}
          </ButtonLink>
        </RevealItem>
        <RevealItem
          variant="scale"
          className="relative isolate min-h-72 overflow-hidden rounded-3xl surface lg:col-span-2"
        >
          {/* Close-up, so it doesn't repeat the hero image. Scanned in, like the hero. */}
          <ScanReveal className="absolute inset-0">
            <PrintDoor className="absolute top-8 left-8 w-[46rem] max-w-none" />
          </ScanReveal>
        </RevealItem>
        {others.map((service) => (
          <RevealItem
            as="article"
            key={service.id}
            className="flex flex-col items-start gap-3 rounded-3xl surface p-7 sm:p-8 lg:col-span-2"
          >
            <span className="mb-8 grid size-12 place-items-center rounded-full panel-gold">
              <service.icon aria-hidden stroke={1.5} className="size-6" />
            </span>
            <h3 className="text-xl font-medium tracking-tight">
              {service.name}
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              {service.summary}
            </p>
            <SiteLink
              href={serviceAction(service)}
              className="mt-auto py-1 font-medium text-brand underline-offset-4 hover:underline"
            >
              {service.action}
            </SiteLink>
          </RevealItem>
        ))}
      </RevealGroup>
      <Reveal className="mt-10 flex justify-center">
        <ButtonLink href={routes.services} variant="outline" size="lg">
          {home.services.moreLink}
          <IconArrowRight data-icon="inline-end" className="size-4" />
        </ButtonLink>
      </Reveal>
    </section>
  )
}
