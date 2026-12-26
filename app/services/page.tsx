import { IconArrowUpRight } from "@tabler/icons-react"
import type { Metadata } from "next"

import { servicesPage as page } from "@/app/services/content"
import { ClosingCta } from "@/components/sections/closing-cta"
import { FaqList } from "@/components/sections/faq-list"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { PageHeader } from "@/components/sections/page-header"
import { SectionHeading } from "@/components/sections/section-heading"
import { ServiceCard } from "@/components/services/service-card"
import { ButtonLink } from "@/components/site/button-link"
import {
  actions,
  otherServices,
  pricing,
  routes,
  servicePages,
  services,
} from "@/content"
import { pageMetadata } from "@/lib/metadata"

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
      />

      <div className="mx-auto flex max-w-272 flex-col gap-4 px-5 lg:px-8">
        <h2 className="sr-only">{page.listTitle}</h2>
        <RevealGroup
          as="ul"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {servicePages.map((service) => (
            <RevealItem
              as="li"
              key={service.id}
              id={service.id}
              className="scroll-mt-24"
            >
              <ServiceCard service={service} />
            </RevealItem>
          ))}
        </RevealGroup>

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
