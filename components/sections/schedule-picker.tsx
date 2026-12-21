"use client"

import { IconArrowRight, IconMapPin } from "@tabler/icons-react"
import { useId, useState } from "react"

import { Swap } from "@/components/motion/swap"
import { ButtonLink } from "@/components/site/button-link"
import { SiteLink } from "@/components/site/site-link"
import {
  booking,
  routes,
  schedulePicker as copy,
  type ServiceArea,
} from "@/content"
import {
  WEEKDAYS,
  areaHours,
  findArea,
  formatDate,
  listDays,
  nextDates,
  toIsoDate,
  weekOverview,
  type Blocked,
} from "@/lib/schedule"
import { useToday } from "@/lib/use-today"
import { cn } from "@/lib/utils"

export const pillClass =
  "cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors has-checked:border-transparent has-checked:bg-primary has-checked:text-primary-foreground hover:border-foreground/30 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background"

/** Pick a city, see its days and next dates, then go to booking with both filled in. */
export function SchedulePicker({
  areas,
  blocked,
}: {
  areas: ServiceArea[]
  blocked?: Blocked
}) {
  const id = useId()
  const [city, setCity] = useState(areas[0].city)
  const [pickedDate, setPickedDate] = useState<string | null>(null)
  const today = useToday()
  const area = findArea(city, areas) ?? areas[0]
  const dates = today ? nextDates(today, area.weekdays, 4, blocked) : []
  const hours = areaHours(area)
  const options = dates.map((date) => ({
    value: toIsoDate(date),
    label: formatDate(date),
  }))
  const chosen =
    options.find((option) => option.value === pickedDate) ?? options[0]
  const bookHref = `${routes.book}?${new URLSearchParams({
    city: area.city,
    ...(chosen && { date: chosen.value }),
  })}`

  return (
    <div className="grid overflow-hidden rounded-3xl surface lg:grid-cols-[1fr_1.15fr]">
      <fieldset className="flex flex-col gap-4 border-b p-6 sm:p-8 lg:border-r lg:border-b-0">
        <legend className="float-left mb-4 text-sm text-muted-foreground">
          {copy.cityLabel}
        </legend>
        <div className="clear-left flex flex-wrap gap-2">
          {areas.map((item) => (
            <label key={item.city} className={pillClass}>
              <input
                type="radio"
                name={`${id}city`}
                value={item.city}
                checked={item.city === city}
                onChange={() => setCity(item.city)}
                className="sr-only"
              />
              {item.city}
            </label>
          ))}
        </div>
        <div className="mt-4 hidden border-t pt-6 lg:block">
          <h3 className="mb-3 text-sm text-muted-foreground">
            {copy.weekTitle}
          </h3>
          <dl className="grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[6rem_1fr]">
            {weekOverview(areas).map((entry) => (
              <div key={entry.name} className="contents">
                <dt className="font-medium">{entry.name}</dt>
                <dd className="mb-2 text-muted-foreground sm:mb-0">
                  {entry.cities.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <SiteLink
          href={routes.contact}
          className="mt-auto self-start pt-4 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          {copy.elsewhere}
        </SiteLink>
      </fieldset>

      <div aria-live="polite" className="flex flex-col gap-6 p-6 sm:p-8">
        <Swap swapKey={area.city} className="flex flex-col gap-2">
          <p className="flex items-center gap-2 text-2xl font-medium tracking-tight">
            <IconMapPin aria-hidden className="size-5 text-brand" />
            {area.city}
          </p>
          <p className="text-muted-foreground">
            {area.isFixed ? copy.fixedDays : copy.rotatingDays}{" "}
            {listDays(area.weekdays)}
            {!area.isFixed && copy.rotatingSuffix}
            {hours && `, ${hours}`}
          </p>
        </Swap>

        <ol aria-label={copy.daysLabel} className="grid grid-cols-7 gap-1.5">
          {WEEKDAYS.map(({ day, name, short }) => {
            const isOn = area.weekdays.includes(day)
            return (
              <li
                key={day}
                className={cn(
                  "rounded-xl py-2 text-center text-xs font-medium transition-[color,background-color,box-shadow] duration-300 ease-enter",
                  isOn
                    ? "bg-tint text-brand ring-1 ring-tint-border"
                    : "bg-muted text-muted-foreground/70"
                )}
              >
                <span aria-hidden>{short}</span>
                <span className="sr-only">
                  {name}: {isOn ? copy.visitDay : copy.noVisitDay}
                </span>
              </li>
            )
          })}
        </ol>

        <fieldset className="min-h-22">
          <legend className="mb-3 text-sm text-muted-foreground">
            {copy.datesLabel}
          </legend>
          <Swap
            swapKey={today ? area.city : "loading"}
            className="flex flex-wrap gap-2"
          >
            {options.length === 0 && today && (
              <p className="text-sm text-muted-foreground">{copy.noDates}</p>
            )}
            {options.map((option) => (
              <label key={option.value} className={pillClass}>
                <input
                  type="radio"
                  name={`${id}date`}
                  value={option.value}
                  checked={option.value === chosen?.value}
                  onChange={() => setPickedDate(option.value)}
                  className="sr-only"
                />
                {option.label}
              </label>
            ))}
          </Swap>
        </fieldset>

        <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">{booking.confirmNote}</p>
          <ButtonLink href={bookHref} size="lg">
            {chosen ? copy.bookDate(chosen.label) : copy.bookCity(area.city)}
            <IconArrowRight data-icon="inline-end" className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
