import { IconArrowRight } from "@tabler/icons-react"

import { home } from "@/app/(home)/content"
import { Reveal } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"
import { ServiceCard } from "@/components/services/service-card"
import { ButtonLink } from "@/components/site/button-link"
import { routes, servicePages } from "@/content"

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-6xl px-5 pb-20 lg:px-8 lg:pb-28"
    >
      <SectionHeading
        id="services-title"
        description={home.services.description}
      >
        {home.services.title}
      </SectionHeading>
      {/* Not revealed on scroll: these are the first thing people come for. */}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {servicePages.map((service) => (
          <li key={service.id}>
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
      <Reveal className="mt-10 flex justify-center">
        <ButtonLink href={routes.services} variant="outline" size="lg">
          {home.services.moreLink}
          <IconArrowRight data-icon="inline-end" className="size-4" />
        </ButtonLink>
      </Reveal>
    </section>
  )
}
