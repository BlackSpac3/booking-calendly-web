import { IconArrowRight } from "@tabler/icons-react"

import { SiteLink } from "@/components/site/site-link"
import { serviceCard as copy, servicePage, type Service } from "@/content"

/** A service at a glance. The whole card is one link to the service's page. */
export function ServiceCard({
  service,
  headingLevel: Heading = "h3",
}: {
  service: Service
  headingLevel?: "h2" | "h3"
}) {
  return (
    <div className="group/card relative flex h-full flex-col items-start gap-3 rounded-3xl surface p-6 transition-shadow has-focus-visible:ring-2 has-focus-visible:ring-ring sm:p-7">
      <span className="mb-3 grid size-12 place-items-center rounded-full panel-gold">
        <service.icon aria-hidden stroke={1.5} className="size-6" />
      </span>
      <Heading className="text-xl font-medium tracking-tight">
        {service.name}
      </Heading>
      <p className="leading-relaxed text-muted-foreground">{service.summary}</p>
      <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-4">
        <SiteLink
          href={servicePage(service.slug)}
          className="flex items-center gap-1.5 font-medium text-brand underline-offset-4 outline-none group-hover/card:underline after:absolute after:inset-0 after:rounded-3xl"
        >
          {service.id === "security" ? copy.quote : copy.view}
          <span className="sr-only">: {service.name}</span>
          <IconArrowRight aria-hidden className="size-4" />
        </SiteLink>
        <p className="text-sm text-muted-foreground">{service.price}</p>
      </div>
    </div>
  )
}
