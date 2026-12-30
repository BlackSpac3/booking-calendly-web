"use client"

import { useRef, useState } from "react"

import { useSend } from "@/components/booking/booking-context"
import {
  FlowNotice,
  PanelBody,
  PanelFooter,
  type Notice,
} from "@/components/booking/panel-parts"
import { Button } from "@/components/ui/button"
import { bookingModal, forms } from "@/content"
import type { ReviewData } from "@/lib/api/routes/bookings/booking-routes.types"
import type { SiteDetails } from "@/lib/api/site-details"
import { moveFocusTo } from "@/lib/bring-into-view"
import { formatDuration } from "@/lib/dates"
import { visitTimes } from "@/lib/visit-times"

const copy = bookingModal.review

/** Everything the server will book, as the server wrote it. */
function reviewLines(review: ReviewData, site: SiteDetails) {
  const { details } = review
  const { visit, viewer } = visitTimes(review)
  const services = review.services.map(
    ({ id, service_name }) =>
      site.services.find((service) => service.id === id)?.name ?? service_name
  )
  return [
    [copy.lines.services, services.join(", ")],
    [copy.lines.when, visit],
    [copy.lines.viewerTime, viewer],
    [copy.lines.duration, formatDuration(review.duration_minutes)],
    [copy.lines.people, String(details.people)],
    [forms.fields.city, review.city_name],
    [copy.lines.address, details.service_address],
    [forms.fields.legalName, details.legal_name],
    [forms.fields.preferredName, details.preferred_name],
    [forms.fields.phone, details.phone],
    [forms.fields.email, details.email],
    [forms.fields.company, details.company],
    [forms.fields.notes, details.special_requests],
  ].filter((line): line is [string, string] => Boolean(line[1]))
}

/** The last look before sending. Shows only what the server sent back. */
export function ReviewStep({
  review,
  site,
  notice,
  isChecking,
  onChange,
  onRestart,
}: {
  review: ReviewData
  site: SiteDetails
  notice?: Notice
  /** A new review is on its way, so this one can't be sent. */
  isChecking: boolean
  onChange: () => void
  onRestart: () => void
}) {
  const { isUnsure, isPending, isWaiting, send } = useSend()
  const [isRestarting, setIsRestarting] = useState(false)
  const restartRef = useRef<HTMLButtonElement>(null)
  const sendLabel = isUnsure ? copy.sendAgain : bookingModal.submit
  return (
    <>
      <PanelBody className="flex flex-col gap-6 motion-safe:animate-rise">
        <FlowNotice notice={notice} />
        <dl className="divide-y rounded-2xl border px-4">
          {reviewLines(review, site).map(([label, value]) => (
            <div
              key={label}
              className="grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="min-w-0 font-medium wrap-anywhere whitespace-pre-line">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {isRestarting && !isPending && (
          <div
            ref={moveFocusTo}
            tabIndex={-1}
            role="alert"
            className="flex scroll-my-28 flex-col items-start gap-3 outline-none"
          >
            <p>{copy.restart.warning}</p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={onRestart}>
                {copy.restart.confirm}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setIsRestarting(false)
                  restartRef.current?.focus()
                }}
              >
                {copy.restart.cancel}
              </Button>
            </div>
          </div>
        )}
      </PanelBody>
      <PanelFooter>
        {isUnsure ? (
          <Button
            ref={restartRef}
            variant="link"
            className="px-0"
            disabled={isPending || isRestarting}
            onClick={() => setIsRestarting(true)}
          >
            {copy.restart.ask}
          </Button>
        ) : (
          <Button
            variant="link"
            className="px-0"
            disabled={isPending || isChecking}
            onClick={onChange}
          >
            {bookingModal.change}
          </Button>
        )}
        <Button
          size="lg"
          disabled={isPending || isChecking || isWaiting}
          onClick={() => send(review)}
        >
          {isPending ? forms.sending : isChecking ? copy.checking : sendLabel}
        </Button>
      </PanelFooter>
    </>
  )
}
