import { IconArrowUpRight } from "@tabler/icons-react"
import type { Metadata } from "next"

import { servicesPage as page } from "@/app/services/content"
import { ClosingCta } from "@/components/sections/closing-cta"
import { FaqList } from "@/components/sections/faq-list"
import { Reveal } from "@/components/motion/reveal"
import { PageHeader } from "@/components/sections/page-header"
import { SectionHeading } from "@/components/sections/section-heading"
import { ButtonLink } from "@/components/site/button-link"
import {
  actions,
  contactAbout,
  otherServices,
  pricing,
  routes,
  serviceAction,
  services,
} from "@/content"
import { pageMetadata } from "@/lib/metadata"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  ...page.meta,
  path: routes.services,
})

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        title={page.header.title}
        description={page.header.description}
      >
        <nav
          aria-label={page.jumpLabel}
          className="mt-4 flex flex-wrap justify-center gap-2"
        >
          {services.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="flex items-center gap-2 rounded-full border bg-background/60 px-4 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors hover:border-foreground/30"
            >
              <service.icon aria-hidden className="size-4 text-brand" />
              {service.name}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="mx-auto flex max-w-272 flex-col gap-4 px-5 lg:px-8">
        {services.map((service, index) => (
          <Reveal
            as="section"
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-title`}
            className="grid scroll-mt-24 overflow-hidden rounded-3xl surface lg:grid-cols-[1.3fr_1fr]"
          >
            <div className="flex flex-col items-start gap-5 p-7 sm:p-10">
              <span
                className={cn(
                  "grid size-12 place-items-center rounded-full",
                  index === 0
                    ? "panel-gold"
                    : "bg-tint text-brand ring-1 ring-tint-border"
                )}
              >
                <service.icon aria-hidden stroke={1.5} className="size-6" />
              </span>
              <h2
                id={`${service.id}-title`}
                className="text-3xl font-medium tracking-[-0.022em]"
              >
                {service.name}
              </h2>
              <p className="max-w-[60ch] leading-relaxed text-muted-foreground">
                {service.details.intro}
              </p>
              <ul className="flex flex-col gap-2.5 text-sm leading-relaxed">
                {service.details.notes.map((note) => (
                  <li key={note} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {note}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-4">
                <ButtonLink href={serviceAction(service)} size="lg">
                  {service.action}
                </ButtonLink>
                <p className="text-sm text-muted-foreground">
                  {page.priceLabel}{" "}
                  <span className="font-medium text-foreground">
                    {service.price}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 border-t bg-muted/40 p-7 sm:p-10 lg:border-t-0 lg:border-l">
              <h3 className="text-sm text-muted-foreground">
                {page.usesTitle}
              </h3>
              <ul className="flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap">
                {service.details.uses.map((use) => (
                  <li
                    key={use}
                    className="rounded-full border bg-background px-3.5 py-1.5 text-sm lg:rounded-none lg:border-0 lg:border-b lg:bg-transparent lg:px-0 lg:py-3 lg:last:border-b-0"
                  >
                    {use}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}

        <Reveal
          as="section"
          variant="scale"
          aria-labelledby="groups-title"
          className="flex flex-col items-start gap-6 rounded-3xl panel-gold p-7 sm:p-10 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex max-w-xl flex-col gap-3">
            <h2
              id="groups-title"
              className="text-3xl font-medium tracking-[-0.022em]"
            >
              {page.groupDays.title}
            </h2>
            <p className="leading-relaxed text-panel-foreground/90">
              {page.groupDays.description}
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {page.groupDays.audiences.map((audience) => (
                <li
                  key={audience}
                  className="rounded-full bg-panel-chip px-3.5 py-1.5 text-sm"
                >
                  {audience}
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink
            href={contactAbout("group-day")}
            variant="outline"
            size="lg"
            className="dark shrink-0 text-foreground"
          >
            {page.groupDays.action}
          </ButtonLink>
        </Reveal>

        <Reveal
          as="section"
          aria-labelledby="other-title"
          className="flex flex-col items-start gap-6 rounded-3xl surface p-7 sm:p-10 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex max-w-xl flex-col gap-2">
            <h2 id="other-title" className="text-xl font-medium tracking-tight">
              {page.other.title}
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {page.other.description}
            </p>
          </div>
          <ButtonLink
            href={otherServices.href}
            variant="outline"
            size="lg"
            className="shrink-0"
          >
            {otherServices.label}
            <IconArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only">{actions.newTab}</span>
          </ButtonLink>
        </Reveal>
      </div>

      <section
        id="prices"
        aria-labelledby="prices-title"
        className="mx-auto max-w-3xl px-5 pt-24 lg:pt-32"
      >
        <SectionHeading id="prices-title" description={page.prices.description}>
          {page.prices.title}
        </SectionHeading>
        <Reveal className="mt-12">
          <table className="w-full overflow-hidden rounded-3xl surface text-left">
            <thead className="sr-only">
              <tr>
                <th scope="col">{page.prices.serviceColumn}</th>
                <th scope="col">{page.prices.priceColumn}</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-b">
                  <th scope="row" className="px-6 py-5 font-medium sm:px-8">
                    {service.name}
                  </th>
                  <td className="px-6 py-5 text-right sm:px-8">
                    {service.price}
                  </td>
                </tr>
              ))}
              <tr className="border-b">
                <th scope="row" className="px-6 py-5 font-medium sm:px-8">
                  {page.prices.travelLabel}
                </th>
                <td className="px-6 py-5 text-right sm:px-8">
                  {pricing.travelFee}
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-6 py-5 font-medium sm:px-8">
                  {page.prices.taxLabel}
                </th>
                <td className="px-6 py-5 text-right sm:px-8">{pricing.tax}</td>
              </tr>
            </tbody>
          </table>
        </Reveal>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {pricing.rcmpFee}
        </p>
      </section>

      <FaqList title={page.questions.title} ids={page.questions.ids} />
      <ClosingCta
        title={page.closing.title}
        description={page.closing.description}
      />
    </main>
  )
}
