import { IconUser } from "@tabler/icons-react"
import type { Metadata } from "next"

import { aboutPage as page } from "@/app/about/content"
import NotFound from "@/app/not-found"
import { TrustStrip } from "@/components/home/trust-strip"
import { ClosingCta } from "@/components/sections/closing-cta"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { PageHeader } from "@/components/sections/page-header"
import { SectionHeading } from "@/components/sections/section-heading"
import { AboutGate, CityList } from "@/components/site/live-details"
import { contact, routes, site } from "@/content"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  ...page.meta,
  path: routes.about,
})

export default function AboutPage() {
  const facts = [
    { label: page.facts.baseLabel, value: site.base },
    { label: page.facts.areaLabel, value: <CityList /> },
    { label: page.facts.foundedLabel, value: site.foundedYear },
    { label: page.person.languagesLabel, value: contact.languages },
  ]
  return (
    <AboutGate notFound={<NotFound />}>
      <main>
        <PageHeader
          title={page.header.title}
          description={page.header.description}
        />

        <section
          aria-labelledby="story-title"
          className="mx-auto grid max-w-272 gap-10 px-5 pt-12 sm:pt-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-8 lg:pt-20"
        >
          <Reveal>
            <h2
              id="story-title"
              className="text-3xl leading-tight font-medium tracking-[-0.022em] sm:text-4xl"
            >
              {page.story.title}
            </h2>
          </Reveal>
          <RevealGroup className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
            {page.story.paragraphs.map((paragraph) => (
              <RevealItem key={paragraph}>
                <p className="max-w-[60ch] text-pretty">{paragraph}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <section
          aria-labelledby="person-title"
          className="mx-auto max-w-272 px-5 pt-24 lg:px-8 lg:pt-32"
        >
          <Reveal
            variant="scale"
            className="grid overflow-hidden rounded-3xl surface md:grid-cols-[minmax(0,20rem)_1fr]"
          >
            {/* TODO(client): replace with a real photo (next/image). */}
            <div className="grid min-h-72 place-items-center gap-3 border-b bg-muted p-8 text-center text-sm text-muted-foreground md:border-r md:border-b-0">
              <div className="flex flex-col items-center gap-3">
                <IconUser aria-hidden stroke={1.25} className="size-14" />
                {contact.person.photo}
              </div>
            </div>
            <div className="flex flex-col gap-4 p-7 sm:p-10">
              <h2
                id="person-title"
                className="text-3xl font-medium tracking-[-0.022em]"
              >
                {page.person.title}
              </h2>
              <p className="text-brand">{contact.person.role}</p>
              <p className="max-w-[60ch] leading-relaxed text-muted-foreground">
                {page.person.bio}
              </p>
              <dl className="mt-auto grid gap-x-8 gap-y-4 border-t pt-6 text-sm sm:grid-cols-2">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1">
                    <dt className="text-muted-foreground">{fact.label}</dt>
                    <dd className="font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </section>

        <section
          aria-labelledby="values-title"
          className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32"
        >
          <SectionHeading id="values-title">{page.values.title}</SectionHeading>
          <RevealGroup
            as="ul"
            stagger={0.09}
            className="mt-12 grid rounded-3xl surface md:grid-cols-3"
          >
            {page.values.items.map((value) => (
              <RevealItem
                as="li"
                key={value.title}
                className="flex flex-col gap-2.5 border-b p-7 last:border-b-0 sm:p-9 md:border-r md:border-b-0 md:last:border-r-0"
              >
                <h3 className="text-xl font-medium tracking-tight">
                  {value.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <TrustStrip />

        <section
          id="privacy"
          aria-labelledby="privacy-title"
          className="mx-auto max-w-3xl px-5 py-24 lg:py-32"
        >
          <SectionHeading id="privacy-title">
            {page.privacy.title}
          </SectionHeading>
          <RevealGroup
            as="ul"
            stagger={0.05}
            className="mt-12 flex flex-col gap-4 leading-relaxed text-muted-foreground"
          >
            {page.privacy.points.map((point) => (
              <RevealItem as="li" key={point} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                />
                {point}
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <ClosingCta
          title={page.closing.title}
          description={page.closing.description}
        />
      </main>
    </AboutGate>
  )
}
