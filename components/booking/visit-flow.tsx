"use client"

import { useState } from "react"

import {
  PanelBody,
  PanelChoice,
  PanelFooter,
  PanelHeader,
  panelLinkClass,
  type ModalParts,
} from "@/components/booking/panel-parts"
import { ServiceStep } from "@/components/booking/service-step"
import {
  TimeStep,
  bookingMonths,
  type TimeChoice,
  type TimeProblem,
} from "@/components/booking/time-step"
import { SiteLink } from "@/components/site/site-link"
import { Button } from "@/components/ui/button"
import { bookingModal as copy, routes } from "@/content"
import type { SiteDetails } from "@/lib/api/site-details"
import type { BookingRequest } from "@/lib/booking-request"
import {
  BOOKING_STEPS,
  firstStep,
  previousStep,
  type BookingStep,
} from "@/lib/booking-steps"
import { formatSlot } from "@/lib/slots"

/** Opens on a linked day's month if it can be booked, or on this month. */
function toTimeChoice(
  date: string | undefined,
  businessTimezone: string
): TimeChoice {
  const { today, firstMonth, lastMonth } = bookingMonths(businessTimezone)
  const month = date?.slice(0, 7) ?? ""
  const canBook =
    /^\d{4}-\d{2}-\d{2}$/.test(date ?? "") &&
    date! >= today &&
    month <= lastMonth
  return {
    people: "1",
    viewerTimezone: "",
    month: canBook ? month : firstMonth,
    date: canBook ? date! : "",
    slot: null,
  }
}

/** Services, city, day and time, then details. Going back keeps what was filled in. */
export function VisitFlow({
  parts,
  site,
  businessTimezone,
  request,
  onUrgent,
  onPaused,
  onClose,
}: {
  parts: ModalParts
  site: SiteDetails
  businessTimezone: string
  request: BookingRequest
  onUrgent: () => void
  onPaused: () => void
  onClose: () => void
}) {
  const [serviceIds, setServiceIds] = useState(() =>
    site.services
      .filter(({ siteId, canBook }) => canBook && siteId === request.service)
      .map(({ id }) => id)
  )
  const [cityId, setCityId] = useState(
    site.cities.find(({ name }) => name === request.city)?.id
  )
  const [time, setTime] = useState(() =>
    toTimeChoice(request.date, businessTimezone)
  )
  const [problem, setProblem] = useState<TimeProblem>()
  const [step, setStep] = useState<BookingStep>(
    firstStep({ service: serviceIds.length > 0, city: cityId !== undefined })
  )

  const city = site.cities.find(({ id }) => id === cityId)
  const serviceNames = site.services
    .filter(({ id }) => serviceIds.includes(id))
    .map(({ name }) => name)

  const changeTime = (changes: Partial<TimeChoice>) => {
    setTime((current) => ({ ...current, ...changes }))
    setProblem(undefined)
  }
  const reportProblem = (next: TimeProblem) => {
    changeTime(
      next === "slot-taken"
        ? { slot: null }
        : { slot: null, viewerTimezone: "" }
    )
    setProblem(next)
  }
  const pickServices = (next: number[]) => {
    setServiceIds(next)
    changeTime({ slot: null })
  }
  const pickCity = (next: number) => {
    if (next !== cityId) {
      setCityId(next)
      changeTime({ slot: null, date: "" })
    }
    setStep("time")
  }

  const back = previousStep(step)
  const { title, description } = copy.steps[step]

  return (
    <>
      <PanelHeader
        parts={parts}
        title={title}
        description={
          typeof description === "function"
            ? description(city?.name ?? "")
            : description
        }
        progress={copy.progress(
          BOOKING_STEPS.indexOf(step) + 1,
          BOOKING_STEPS.length
        )}
        onBack={back && (() => setStep(back))}
      />

      {step === "service" && (
        <ServiceStep
          site={site}
          value={serviceIds}
          onChange={pickServices}
          onNext={() => setStep(city ? "time" : "city")}
          onUrgent={onUrgent}
          onClose={onClose}
        />
      )}

      {step === "city" && (
        <PanelBody className="flex flex-col gap-5 motion-safe:animate-rise">
          <ul className="grid gap-3 sm:grid-cols-2">
            {site.cities.map((item) => (
              <li key={item.id}>
                <PanelChoice
                  title={item.name}
                  isCurrent={item.id === cityId}
                  onClick={() => pickCity(item.id)}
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

      {step === "time" && city && (
        <TimeStep
          cityId={city.id}
          serviceIds={serviceIds}
          businessTimezone={businessTimezone}
          value={time}
          problem={problem}
          onChange={changeTime}
          onProblem={reportProblem}
          onPaused={onPaused}
          onNext={() => setStep("details")}
        />
      )}

      {step === "details" && time.slot && (
        <>
          <PanelBody>
            <p className="font-medium">
              {[serviceNames.join(", "), formatSlot(time.slot, "service")].join(
                ", "
              )}
            </p>
          </PanelBody>
          <PanelFooter className="justify-end">
            <Button size="lg" disabled>
              {copy.submit}
            </Button>
          </PanelFooter>
        </>
      )}
    </>
  )
}
