"use client"

import { useEffect, useEffectEvent, useState } from "react"

import { useSend } from "@/components/booking/booking-context"
import { DetailsStep } from "@/components/booking/details-step"
import {
  PanelBody,
  PanelChoice,
  PanelHeader,
  panelLinkClass,
  type ModalParts,
  type Notice,
} from "@/components/booking/panel-parts"
import { ReviewStep } from "@/components/booking/review-step"
import { ServiceStep } from "@/components/booking/service-step"
import {
  TimeStep,
  bookingMonths,
  type TimeChoice,
  type TimeProblem,
} from "@/components/booking/time-step"
import { SiteLink } from "@/components/site/site-link"
import { bookingModal as copy, forms, routes } from "@/content"
import { useCooldown } from "@/hooks/use-cooldown"
import { getFieldErrors } from "@/lib/api/api-error"
import { nextMove } from "@/lib/api/next-move"
import type {
  ReviewData,
  VisitDetails,
} from "@/lib/api/routes/bookings/booking-routes.types"
import type { SiteDetails } from "@/lib/api/site-details"
import type { BookingRequest } from "@/lib/booking-request"
import {
  BOOKING_STEPS,
  firstStep,
  previousStep,
  type BookingStep,
} from "@/lib/booking-steps"
import type { DetailsInput } from "@/lib/schemas/visit-details.schema"
import { formatSlot, toPeople } from "@/lib/slots"
import {
  detailProblems,
  splitFieldErrors,
  toDetailsInput,
  toReviewInput,
  type DetailsField,
} from "@/lib/visit-details"
import { useReviewBookingMutation } from "@/queries/bookings/use-booking-mutations"
import { useForgetAvailability } from "@/queries/bookings/use-booking-queries"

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

/** The time picked for a request that's being looked at again. */
const sentTimeChoice = ({ details, slot }: ReviewData): TimeChoice => ({
  people: String(details.people),
  viewerTimezone: details.viewer_timezone ?? "",
  month: slot.service_start.slice(0, 7),
  date: slot.service_start.slice(0, 10),
  slot,
})

type DetailErrors = Partial<Record<DetailsField, string>>

/**
 * Services, city, day and time, details, then a last look. Going back keeps
 * what was filled in. Opens on the last look when a request is on its way or
 * may have arrived.
 */
export function VisitFlow({
  parts,
  site,
  businessTimezone,
  request,
  onUrgent,
  onPaused,
  onRestart,
  onClose,
}: {
  parts: ModalParts
  site: SiteDetails
  businessTimezone: string
  request: BookingRequest
  onUrgent: () => void
  onPaused: () => void
  /** Forgets everything here and starts over. */
  onRestart: () => void
  onClose: () => void
}) {
  const send = useSend()
  const sent = send.attempt?.review
  const [serviceIds, setServiceIds] = useState(
    () =>
      sent?.details.service_ids ??
      site.services
        .filter(({ siteId, canBook }) => canBook && siteId === request.service)
        .map(({ id }) => id)
  )
  const [cityId, setCityId] = useState(
    sent?.details.city_id ??
      site.cities.find(({ name }) => name === request.city)?.id
  )
  const [time, setTime] = useState(() =>
    sent ? sentTimeChoice(sent) : toTimeChoice(request.date, businessTimezone)
  )
  const [problem, setProblem] = useState<TimeProblem>()
  const [review, setReview] = useState(sent ?? null)
  const [step, setStep] = useState<BookingStep>(
    sent
      ? "review"
      : firstStep({
          service: serviceIds.length > 0,
          city: cityId !== undefined,
        })
  )
  const [defaults] = useState(() => sent && toDetailsInput(sent.details))
  const [errors, setErrors] = useState<DetailErrors>({})
  const [notice, setNotice] = useState<Notice>()
  const [isWaiting, startWaiting] = useCooldown()
  const check = useReviewBookingMutation()
  const forgetAvailability = useForgetAvailability()

  const city = site.cities.find(({ id }) => id === cityId)
  const services = site.services.filter(({ id }) => serviceIds.includes(id))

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

  const showDetails = (nextNotice?: Notice, nextErrors: DetailErrors = {}) => {
    setReview(null)
    setNotice(nextNotice)
    setErrors(nextErrors)
    setStep("details")
  }

  const startReview = (details: VisitDetails) =>
    check.mutate(details, {
      onSuccess: (next) => {
        setReview(next)
        setErrors({})
        setStep("review")
      },
      onError: (error) => handleFailure(error, "review"),
    })

  /** Does what the failure calls for. The API guide's section 07. */
  const handleFailure = (error: unknown, stage: "review" | "submit") => {
    const move = nextMove(error, stage)
    if (move === "closed") return onPaused()
    if (move === "pick-time") {
      forgetAvailability()
      showDetails()
      reportProblem("slot-taken")
      return setStep("time")
    }
    if (move === "review-again" && stage === "submit" && review) {
      setNotice({ message: copy.review.changed })
      return startReview(review.details)
    }
    if (move === "fix-fields") {
      const { byField, other } = splitFieldErrors(getFieldErrors(error))
      const hasMarked = Object.keys(byField).length > 0
      const message = [hasMarked && forms.errors.summary, ...other]
        .filter(Boolean)
        .join(" ")
      return showDetails({ message: message || copy.review.retry }, byField)
    }
    if (move === "call-us") {
      return showDetails({ message: copy.review.callUs, canCall: true })
    }
    if (move === "wait") startWaiting()
    showDetails({
      message: move === "wait" ? forms.errors.busy : copy.review.retry,
    })
  }

  // The send lives above the modal, so its outcome may already be known when
  // this opens. Unknown outcomes stay on the review, to be sent again.
  const sendMove = send.error ? nextMove(send.error, "submit") : undefined
  const isHeld = sendMove === "retry-same" || sendMove === "wait"
  const settleSend = useEffectEvent(() => {
    if (!send.error || isHeld) return
    send.clear()
    handleFailure(send.error, "submit")
  })
  useEffect(() => settleSend(), [send.error])

  const isUnsure = Boolean(send.attempt?.isUnsure)
  const isBusy = send.isWaiting || sendMove === "wait"
  const sendMessage = [
    isBusy && forms.errors.busy,
    isUnsure && copy.review.unsure,
  ]
    .filter(Boolean)
    .join(" ")

  const submitDetails = (input: DetailsInput) => {
    if (!city || !time.slot) return
    const problems = Object.entries(detailProblems(input))
    if (problems.length > 0) {
      setNotice({ message: forms.errors.summary })
      setErrors(
        Object.fromEntries(
          problems.map(([field, name]) => [field, forms.errors[name]])
        )
      )
      return
    }
    setNotice(undefined)
    setErrors({})
    startReview(
      toReviewInput(input, {
        cityId: city.id,
        serviceIds,
        people: toPeople(time.people) ?? 1,
        startUtc: time.slot.start_utc,
        viewerTimezone: time.viewerTimezone,
      })
    )
  }

  const back = previousStep(step)
  const goBack = () => {
    // An answer to a review that's been left behind mustn't move the screen.
    check.reset()
    if (step === "review") {
      send.clear()
      return showDetails()
    }
    setNotice(undefined)
    if (back) setStep(back)
  }
  // Once sent, a request can only be sent again or left behind on purpose.
  const isLocked = send.isPending || isUnsure

  const { title, description } = copy.steps[step]
  const intro =
    typeof description === "function"
      ? description(city?.name ?? "")
      : description

  return (
    <>
      <PanelHeader
        parts={parts}
        title={title}
        description={
          // "The time isn't held" may not be true any more.
          isUnsure ? undefined : intro
        }
        progress={copy.progress(
          BOOKING_STEPS.indexOf(step) + 1,
          BOOKING_STEPS.length
        )}
        onBack={back && !isLocked ? goBack : undefined}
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

      <DetailsStep
        isHidden={step !== "details"}
        summary={[
          ...services.map(({ name }) => name),
          time.slot && formatSlot(time.slot, "service"),
          city?.name,
        ]
          .filter(Boolean)
          .join(", ")}
        services={services}
        defaults={defaults}
        errors={errors}
        notice={notice}
        isChecking={check.isPending}
        isWaiting={isWaiting}
        onChangeTime={goBack}
        onSubmit={submitDetails}
      />

      {step === "review" && review && (
        <ReviewStep
          review={review}
          site={site}
          notice={sendMessage ? { message: sendMessage } : notice}
          isChecking={check.isPending}
          onChange={goBack}
          onRestart={() => {
            send.clear()
            // The first request may hold a time now.
            forgetAvailability()
            onRestart()
          }}
        />
      )}
    </>
  )
}
