"use client"

import { IconCalendarOff, IconPhone } from "@tabler/icons-react"
import { useState } from "react"

import {
  PanelBody,
  PanelHeader,
  type ModalParts,
} from "@/components/booking/panel-parts"
import { UrgentForm } from "@/components/booking/urgent-form"
import { VisitFlow } from "@/components/booking/visit-flow"
import { ButtonLink } from "@/components/site/button-link"
import { Button } from "@/components/ui/button"
import { actions, bookingModal as copy, contact } from "@/content"
import { useAvailability } from "@/hooks/use-availability"
import type { BookingRequest } from "@/lib/booking-request"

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
  const [isUrgent, setIsUrgent] = useState(request.isUrgent)
  const { data, hasFailed, reload } = useAvailability()
  const urgentForm = { parts, city: request.city, onClose }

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
  if (!data && hasFailed) {
    return (
      <>
        <PanelHeader
          parts={parts}
          title={copy.failed.title}
          description={copy.failed.description}
        />
        <PanelBody className="flex flex-wrap gap-3">
          <Button size="lg" onClick={reload}>
            {copy.failed.retry}
          </Button>
          <ButtonLink href={contact.phone.href} variant="outline" size="lg">
            <IconPhone className="size-4" />
            {actions.callNumber}
          </ButtonLink>
        </PanelBody>
      </>
    )
  }
  if (!data) {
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
  if (!data.isOpen) {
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
            {data.pausedMessage}
          </p>
        }
      />
    )
  }
  return (
    <VisitFlow
      parts={parts}
      cities={data.cities}
      request={request}
      onReload={reload}
      onUrgent={() => setIsUrgent(true)}
      onClose={onClose}
    />
  )
}
