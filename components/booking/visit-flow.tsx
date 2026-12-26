"use client"

import {
  IconArrowRight,
  IconCalendarEvent,
  IconPhone,
} from "@tabler/icons-react"
import { useId, useState } from "react"

import { requestVisit } from "@/app/actions/booking"
import { MonthCalendar } from "@/components/booking/month-calendar"
import {
  PanelBody,
  PanelChoice,
  PanelFooter,
  PanelHeader,
  panelLinkClass,
  Received,
  type ModalParts,
} from "@/components/booking/panel-parts"
import { ServiceStep } from "@/components/booking/service-step"
import { FormNotices } from "@/components/forms/form-notices"
import { TextField } from "@/components/forms/text-field"
import { useFormAction } from "@/components/forms/use-form-action"
import { Swap } from "@/components/motion/swap"
import { ButtonLink } from "@/components/site/button-link"
import { SiteLink } from "@/components/site/site-link"
import { Button } from "@/components/ui/button"
import {
  actions,
  booking,
  bookingModal as copy,
  contact,
  findService,
  forms,
  isPlaceholder,
  pricing,
  routes,
  serviceAreas,
  visit as visitInfo,
} from "@/content"
import type { BookingRequest } from "@/lib/booking-request"
import {
  BOOKING_STEPS,
  firstStep,
  previousStep,
  type BookingStep,
} from "@/lib/booking-steps"
import { initialFormState } from "@/lib/forms"
import {
  findArea,
  formatDate,
  formatTime,
  formatVisit,
  listDays,
  slotKey,
  type CityAvailability,
} from "@/lib/schedule"

const { fields } = forms

/** What the visit costs and how long it takes: the facts we have, then what we'll confirm. */
function visitFacts(price: string | undefined) {
  const { travelFee } = pricing
  const { perPerson } = visitInfo.length
  const hasPrice = price !== undefined && !isPlaceholder(price)
  const hasTravelFee = !isPlaceholder(travelFee)
  return [
    hasPrice && copy.price(price),
    hasTravelFee && copy.travelFee(travelFee),
    !isPlaceholder(perPerson) && copy.duration(perPerson),
    !hasPrice && !hasTravelFee && copy.costLater,
    !hasPrice && hasTravelFee && copy.priceLater,
    hasPrice && !hasTravelFee && copy.travelFeeLater,
  ].filter((fact) => fact !== false)
}

/** Service, city, day and time, then details. Going back keeps what was filled in. */
export function VisitFlow({
  parts,
  cities,
  request,
  onReload,
  onUrgent,
  onClose,
}: {
  parts: ModalParts
  cities: CityAvailability[]
  request: BookingRequest
  onReload: () => void
  onUrgent: () => void
  onClose: () => void
}) {
  const id = useId()
  const [city, setCity] = useState(findArea(request.city, cities)?.city ?? "")
  // null until one is picked, "" for "not sure". A link's service only counts
  // if it can be booked online.
  const [service, setService] = useState<string | null>(() => {
    const linked = findService(request.service)
    return linked?.isBookable ? linked.id : null
  })
  const [step, setStep] = useState<BookingStep>(
    firstStep({ service: service !== null, city: Boolean(city) })
  )
  const [pickedDate, setPickedDate] = useState(request.date ?? "")
  const [pickedTime, setPickedTime] = useState("")
  const [sentSlot, setSentSlot] = useState("")
  const { state, onSubmit, isPending } = useFormAction(requestVisit)
  const errors = state.errors ?? {}

  // Checked against the latest open days, which can change while this is open.
  const area = findArea(city, cities)
  const day = area?.days.find((item) => item.date === pickedDate)
  const date = day?.date ?? ""
  const time = day?.times.includes(pickedTime) ? pickedTime : ""
  const visit = date && time ? formatVisit(date, time) : ""

  const chosen = findService(service ?? undefined)
  const summary = [chosen?.name, visit, city].filter(Boolean).join(", ")

  const pickService = (next: string) => {
    setService(next)
    setStep(firstStep({ service: true, city: Boolean(city) }))
  }
  const pickCity = (next: string) => {
    if (next !== city) {
      setCity(next)
      setPickedDate("")
      setPickedTime("")
    }
    setStep("time")
  }
  const pickDate = (next: string) => {
    setPickedDate(next)
    setPickedTime("")
  }
  const back = previousStep(step)
  const goBack = () => {
    // The day may be full by now, so show the latest ones.
    if (step === "details" && errors.time) onReload()
    if (back) setStep(back)
  }

  if (state.status === "sent") {
    return (
      <Received
        parts={parts}
        {...booking.received}
        summary={summary}
        onClose={onClose}
      />
    )
  }

  const { title, description } = copy.steps[step]
  // "That time was taken" stops applying once another time is picked.
  const isStaleError = errors.time && sentSlot !== slotKey(date, time)

  return (
    <>
      <PanelHeader
        parts={parts}
        title={title}
        description={
          typeof description === "function" ? description(city) : description
        }
        progress={copy.progress(
          BOOKING_STEPS.indexOf(step) + 1,
          BOOKING_STEPS.length
        )}
        onBack={back && goBack}
      />

      {step === "service" && (
        <ServiceStep
          value={service}
          onPick={pickService}
          onUrgent={onUrgent}
          onClose={onClose}
        />
      )}

      {step === "city" && (
        <PanelBody className="flex flex-col gap-5 motion-safe:animate-rise">
          <ul className="grid gap-3 sm:grid-cols-2">
            {cities.map((item) => (
              <li key={item.city}>
                <PanelChoice
                  title={item.city}
                  detail={listDays(item.weekdays)}
                  isCurrent={item.city === city}
                  onClick={() => pickCity(item.city)}
                />
              </li>
            ))}
          </ul>
          <SiteLink
            href={routes.contact}
            onClick={onClose}
            className={`${panelLinkClass} self-start`}
          >
            {copy.elsewhere}
          </SiteLink>
        </PanelBody>
      )}

      {step === "time" && area && area.days.length === 0 && (
        <PanelBody className="flex flex-col items-start gap-5">
          <p className="text-muted-foreground">{copy.noDays}</p>
          <ButtonLink href={contact.phone.href} variant="outline" size="lg">
            <IconPhone className="size-4" />
            {actions.callNumber}
          </ButtonLink>
        </PanelBody>
      )}

      {step === "time" && area && area.days.length > 0 && (
        <>
          <PanelBody className="grid gap-6 motion-safe:animate-rise md:grid-cols-[1.15fr_1fr] md:gap-8">
            <MonthCalendar
              key={city}
              dates={area.days.map((item) => item.date)}
              value={date}
              onChange={pickDate}
            />
            <fieldset
              aria-live="polite"
              className="min-w-0 border-t pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8"
            >
              <legend className="sr-only">{copy.times.title}</legend>
              <p aria-hidden className="font-medium md:pt-2">
                {copy.times.title}
              </p>
              <Swap swapKey={date} className="flex flex-col gap-4 pt-1">
                <p className="text-sm text-muted-foreground">
                  {day ? formatDate(day.date) : copy.times.pickDay}
                </p>
                {day && (
                  <div className="grid grid-cols-3 gap-2 md:grid-cols-2">
                    {day.times.map((item) => (
                      <label
                        key={item}
                        className="relative cursor-pointer rounded-xl border px-2 py-2.5 text-center text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:border-foreground/30 has-checked:border-transparent has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-popover"
                      >
                        <input
                          type="radio"
                          name={`${id}time`}
                          value={item}
                          checked={item === time}
                          onChange={() => setPickedTime(item)}
                          className="sr-only"
                        />
                        {formatTime(item)}
                      </label>
                    ))}
                  </div>
                )}
              </Swap>
            </fieldset>
            {serviceAreas.isSample && (
              <p className="text-sm text-muted-foreground md:col-span-2">
                {serviceAreas.sampleNote}
              </p>
            )}
          </PanelBody>
          <PanelFooter>
            <p aria-live="polite" className="text-sm font-medium">
              {visit}
            </p>
            <Button
              size="lg"
              disabled={!visit}
              onClick={() => setStep("details")}
              className="shrink-0"
            >
              {copy.next}
              <IconArrowRight data-icon="inline-end" className="size-4" />
            </Button>
          </PanelFooter>
        </>
      )}

      {/* Stays in the page on other steps, so typed details survive going back. */}
      <form
        hidden={step !== "details"}
        noValidate
        aria-label={copy.steps.details.title}
        onSubmit={(event) => {
          setSentSlot(slotKey(date, time))
          onSubmit(event)
        }}
        className="motion-safe:animate-rise"
      >
        <input type="hidden" name="service" value={service ?? ""} />
        <input type="hidden" name="city" value={city} />
        <input type="hidden" name="date" value={date} />
        <input type="hidden" name="time" value={time} />
        <PanelBody className="relative flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-tint px-4 py-3 ring-1 ring-tint-border">
            <div className="flex items-center gap-3 text-sm">
              <IconCalendarEvent
                aria-hidden
                className="size-5 shrink-0 text-brand"
              />
              <div className="flex flex-col gap-0.5">
                <p className="font-medium">{summary}</p>
                {visitFacts(chosen?.price).map((fact) => (
                  <p key={fact} className="text-muted-foreground">
                    {fact}
                  </p>
                ))}
              </div>
            </div>
            <Button variant="link" className="h-auto px-0" onClick={goBack}>
              {copy.change}
            </Button>
          </div>
          <FormNotices state={isStaleError ? initialFormState : state} />
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField
              name="firstName"
              label={fields.firstName}
              autoComplete="given-name"
              error={errors.firstName}
            />
            <TextField
              name="lastName"
              label={fields.lastName}
              autoComplete="family-name"
              error={errors.lastName}
            />
            <TextField
              name="phone"
              type="tel"
              label={fields.phone}
              autoComplete="tel"
              error={errors.phone}
            />
            <TextField
              name="email"
              type="email"
              label={fields.email}
              autoComplete="email"
              error={errors.email}
            />
          </div>
          <TextField
            name="notes"
            label={fields.notes}
            hint={fields.notesHint}
            isMultiline
            isOptional
          />
          <p className="text-sm text-muted-foreground">
            {booking.payment} {booking.privacyNote}
          </p>
        </PanelBody>
        <PanelFooter className="justify-end">
          <Button type="submit" size="lg" disabled={isPending}>
            {isPending ? forms.sending : copy.submit}
          </Button>
        </PanelFooter>
      </form>
    </>
  )
}
