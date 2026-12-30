"use client"

import { IconArrowRight } from "@tabler/icons-react"
import { useId, useState } from "react"

import { home } from "@/app/(home)/content"
import { ButtonLink } from "@/components/site/button-link"
import { PhoneButton } from "@/components/site/live-details"
import { SiteLink } from "@/components/site/site-link"
import { routes } from "@/content"
import { useSiteDetails } from "@/hooks/use-site-details"

const copy = home.areas

/** Pick a city, then open booking with it filled in. */
export function CityPicker() {
  const id = useId()
  const { cities } = useSiteDetails()
  const [picked, setPicked] = useState<string | null>(null)
  if (cities.length === 0) {
    return (
      <div className="flex flex-col items-center gap-6 rounded-3xl surface p-6 text-center sm:p-10">
        <p className="text-muted-foreground">{copy.noCities}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <PhoneButton variant="outline" size="lg" />
          <ButtonLink href={routes.contact} variant="outline" size="lg">
            {home.contact.moreLink}
          </ButtonLink>
        </div>
      </div>
    )
  }
  const city = cities.find(({ name }) => name === picked) ?? cities[0]
  return (
    <div className="flex flex-col gap-6 rounded-3xl surface p-6 sm:p-8">
      <fieldset>
        <legend className="mb-4 text-sm text-muted-foreground">
          {copy.cityLabel}
        </legend>
        <div className="flex flex-wrap gap-2">
          {cities.map(({ id: cityId, name }) => (
            <label
              key={cityId}
              className="relative cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors hover:border-foreground/30 has-checked:border-transparent has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background"
            >
              <input
                type="radio"
                name={`${id}city`}
                value={name}
                checked={name === city.name}
                onChange={() => setPicked(name)}
                className="sr-only"
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <SiteLink
          href={routes.contact}
          className="self-start text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline sm:self-auto"
        >
          {copy.elsewhere}
        </SiteLink>
        <ButtonLink
          href={`${routes.book}?${new URLSearchParams({ city: city.name })}`}
          size="lg"
        >
          {copy.seeDays(city.name)}
          <IconArrowRight data-icon="inline-end" className="size-4" />
        </ButtonLink>
      </div>
    </div>
  )
}
