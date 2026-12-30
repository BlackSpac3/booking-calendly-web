"use client"

import { IconCalendarOff } from "@tabler/icons-react"
import { useState } from "react"

import { useSend, useUrgentSend } from "@/components/booking/booking-context"
import {
  PanelBody,
  PanelHeader,
  type ModalParts,
} from "@/components/booking/panel-parts"
import { BookingReceived } from "@/components/booking/booking-received"
import { UrgentForm } from "@/components/booking/urgent-form"
import { VisitFlow } from "@/components/booking/visit-flow"
import { PhoneButton } from "@/components/site/live-details"
import { Button } from "@/components/ui/button"
import { booking, bookingModal as copy } from "@/content"
import { readSiteDetails } from "@/hooks/use-site-details"
import type { PublicConfig } from "@/lib/api/routes/site/site-routes.types"
import type { BookingRequest } from "@/lib/booking-request"
import { useSiteConfigQuery } from "@/queries/site/use-site-queries"

/** Everything inside the modal. Starts fresh each time the modal opens. */
export function BookingPanel({
  request,
  parts,
  onClose,
}: {
  request: BookingRequest
  parts: ModalParts
  onClose: () => void
}) {
  const urgentSend = useUrgentSend()
  // An urgent request still on its way comes first, so nobody sends it twice.
  const [isUrgent, setIsUrgent] = useState(
    request.isUrgent || !urgentSend.isIdle
  )
  const latest = useSiteConfigQuery({ refetchOnMount: "always" })
  // Booking starts from fresh settings and keeps them until it's closed, so a
  // later refresh never moves someone off the page they're filling in.
  const [config, setConfig] = useState<PublicConfig | null>(null)
  const [isClosed, setIsClosed] = useState(false)
  if (!config && latest.isFetchedAfterMount && latest.isSuccess) {
    setConfig(latest.data)
  }
  const send = useSend()
  const [flow, setFlow] = useState(0)
  const urgentForm = { parts, city: request.city, onClose }

  if (send.receipt) {
    return (
      <BookingReceived parts={parts} receipt={send.receipt} onClose={onClose} />
    )
  }
  if (isUrgent) {
    return (
      <UrgentForm
        {...urgentForm}
        title={copy.urgent.title}
        description={copy.urgent.intro}
        onBack={request.isUrgent ? undefined : () => setIsUrgent(false)}
      />
    )
  }
  if (!config && latest.isFetchedAfterMount && latest.isError) {
    return (
      <>
        <PanelHeader
          parts={parts}
          title={copy.failed.title}
          description={copy.failed.description}
        />
        <PanelBody className="flex flex-wrap gap-3">
          <Button
            size="lg"
            onClick={() => void latest.refetch()}
            disabled={latest.isFetching}
          >
            {copy.failed.retry}
          </Button>
          <PhoneButton variant="outline" size="lg" />
        </PanelBody>
      </>
    )
  }
  if (!config) {
    return (
      <>
        <PanelHeader parts={parts} title={copy.loading.title} />
        <PanelBody>
          <p role="status" className="sr-only">
            {copy.loading.label}
          </p>
          <div aria-hidden className="grid gap-3 sm:grid-cols-2">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-18 rounded-2xl bg-muted motion-safe:animate-pulse"
              />
            ))}
          </div>
        </PanelBody>
      </>
    )
  }
  const site = readSiteDetails(config)
  // A request that may already be booked can still be sent again.
  if (isClosed || (site.isPaused && !send.attempt)) {
    return (
      <UrgentForm
        {...urgentForm}
        title={copy.paused.title}
        notice={
          <p
            role="status"
            className="flex gap-2.5 rounded-2xl border bg-secondary p-4 text-sm leading-relaxed"
          >
            <IconCalendarOff
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-brand"
            />
            {booking.pausedMessage}
          </p>
        }
      />
    )
  }
  return (
    <VisitFlow
      key={flow}
      parts={parts}
      site={site}
      businessTimezone={config.business_timezone}
      request={request}
      onUrgent={() => setIsUrgent(true)}
      onPaused={() => setIsClosed(true)}
      onRestart={() => setFlow(flow + 1)}
      onClose={onClose}
    />
  )
}
