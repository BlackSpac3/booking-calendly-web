"use client"

import { IconArrowUpRight } from "@tabler/icons-react"

import { Reveal } from "@/components/motion/reveal"
import { ButtonLink } from "@/components/site/button-link"
import { actions } from "@/content"
import { useSiteDetails } from "@/hooks/use-site-details"

/** Points to Doorzy Corp's own site, while the backend gives a link to it. */
export function OtherServices({
  title,
  description,
}: {
  title: string
  description: string
}) {
  const { otherServicesUrl } = useSiteDetails()
  if (!otherServicesUrl) return null
  return (
    <Reveal
      as="section"
      aria-labelledby="other-title"
      className="flex flex-col items-start gap-6 rounded-3xl surface p-7 sm:p-10 md:flex-row md:items-center md:justify-between"
    >
      <div className="flex max-w-xl flex-col gap-2">
        <h2 id="other-title" className="text-xl font-medium tracking-tight">
          {title}
        </h2>
        <p className="leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <ButtonLink
        href={otherServicesUrl}
        variant="outline"
        size="lg"
        className="shrink-0"
      >
        {actions.otherServices}
        <IconArrowUpRight aria-hidden className="size-4" />
        <span className="sr-only">{actions.newTab}</span>
      </ButtonLink>
    </Reveal>
  )
}
