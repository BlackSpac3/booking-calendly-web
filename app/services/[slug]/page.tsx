import { IconArrowLeft, IconArrowRight, IconMapPin } from "@tabler/icons-react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { servicePageCopy as copy } from "@/app/services/[slug]/content"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { ClosingCta } from "@/components/sections/closing-cta"
import { FaqList } from "@/components/sections/faq-list"
import { PageHeader } from "@/components/sections/page-header"
import { ButtonLink } from "@/components/site/button-link"
import { SiteLink } from "@/components/site/site-link"
import {
  cityList,
  routes,
  serviceAction,
  servicePage,
  servicePages,
} from "@/content"
import { pageMetadata } from "@/lib/metadata"

type Props = { params: Promise<{ slug: string }> }

/** Only the services listed in `content/services.ts` have pages. */
export const dynamicParams = false

export const generateStaticParams = () =>
  servicePages.map(({ slug }) => ({ slug }))

async function getService(params: Props["params"]) {
  const { slug } = await params
  return servicePages.find((service) => service.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page, slug } = await getService(params)
  return pageMetadata({
    title: page.title,
    description: page.metaDescription,
    path: servicePage(slug),
  })
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params)
  const lists = [
    { title: copy.usesTitle, items: service.details.uses },
    { title: copy.prepareTitle, items: service.details.prepare },
    { title: copy.notesTitle, items: service.details.notes },
    {
      title: copy.booking.title,
      items: service.isBookable ? copy.booking.bookable : copy.booking.arranged,
    },
  ]
  return (
    <main>
      <PageHeader
        title={service.page.title}
        description={service.details.intro}
      >
        <ButtonLink href={serviceAction(service)} size="xl" className="mt-4">
          {service.action}
        </ButtonLink>
        <p className="mt-4 text-muted-foreground">
          {copy.priceLabel}{" "}
          <span className="font-medium text-foreground">{service.price}</span>
        </p>
      </PageHeader>

      <div className="mx-auto flex max-w-272 flex-col gap-4 px-5 lg:px-8">
        <SiteLink
          href={routes.services}
          className="mt-6 mb-2 flex items-center gap-1.5 self-start py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          <IconArrowLeft aria-hidden className="size-4" />
          {copy.back}
        </SiteLink>
        <RevealGroup className="grid gap-4 md:grid-cols-2">
          {lists.map(({ title, items }) => (
            <RevealItem
              as="section"
              key={title}
              className="flex flex-col gap-5 rounded-3xl surface p-7 sm:p-9"
            >
              <h2 className="text-xl font-medium tracking-tight">{title}</h2>
              <ul className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
                {items.map((item) => (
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
          ))}
        </RevealGroup>
        <Reveal
          as="section"
          className="flex flex-col items-start gap-5 rounded-3xl surface p-7 sm:p-9 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-col gap-2">
            <h2 className="flex items-center gap-2 text-xl font-medium tracking-tight">
              <IconMapPin aria-hidden className="size-5 text-brand" />
              {copy.areas.title}
            </h2>
            <p className="max-w-[60ch] leading-relaxed text-muted-foreground">
              {copy.areas.description(cityList)}
            </p>
          </div>
          <ButtonLink
            href={`${routes.home}#areas`}
            variant="outline"
            size="lg"
            className="shrink-0"
          >
            {copy.areas.link}
            <IconArrowRight data-icon="inline-end" className="size-4" />
          </ButtonLink>
        </Reveal>
      </div>

      <FaqList title={copy.questionsTitle} ids={service.page.questionIds} />
      <ClosingCta
        title={copy.closing.title}
        description={copy.closing.description}
      />
    </main>
  )
}
