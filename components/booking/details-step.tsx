"use client"

import { IconCalendarEvent } from "@tabler/icons-react"
import { useEffect, useRef } from "react"

import {
  FlowNotice,
  PanelBody,
  PanelFooter,
  type Notice,
} from "@/components/booking/panel-parts"
import { TextField } from "@/components/forms/text-field"
import { Button } from "@/components/ui/button"
import {
  booking,
  bookingModal as copy,
  findService,
  forms,
  isPlaceholder,
  pricing,
} from "@/content"
import type { SiteDetails } from "@/lib/api/site-details"
import type { DetailsInput } from "@/lib/schemas/visit-details.schema"
import type { DetailsField } from "@/lib/visit-details"

const { fields } = forms

/** What the visit costs: the prices we have, then what we'll confirm. */
function visitCosts(services: SiteDetails["services"]) {
  const { travelFee } = pricing
  const prices = services.map(({ name, siteId }) => ({
    name,
    price: findService(siteId)?.price ?? "[Price]",
  }))
  const hasPrices = prices.every(({ price }) => !isPlaceholder(price))
  const hasTravelFee = !isPlaceholder(travelFee)
  if (!hasPrices && !hasTravelFee) return [copy.costLater]
  return [
    ...(hasPrices
      ? prices.map(({ name, price }) => copy.price(name, price))
      : [copy.priceLater]),
    hasTravelFee ? copy.travelFee(travelFee) : copy.travelFeeLater,
  ]
}

/** Who the visit is for and where. Hidden, not removed, so typed text stays. */
export function DetailsStep({
  isHidden,
  summary,
  services,
  defaults,
  errors,
  notice,
  isChecking,
  isWaiting,
  onChangeTime,
  onSubmit,
}: {
  isHidden: boolean
  summary: string
  services: SiteDetails["services"]
  defaults?: DetailsInput
  errors: Partial<Record<DetailsField, string>>
  notice?: Notice
  isChecking: boolean
  isWaiting: boolean
  onChangeTime: () => void
  onSubmit: (input: DetailsInput) => void
}) {
  const formRef = useRef<HTMLFormElement>(null)
  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus()
  }, [errors])

  const field = (name: DetailsField) => ({
    name,
    defaultValue: defaults?.[name],
    error: errors[name],
  })

  return (
    <form
      ref={formRef}
      hidden={isHidden}
      noValidate
      aria-label={copy.steps.details.title}
      onSubmit={(event) => {
        event.preventDefault()
        if (isChecking || isWaiting) return
        const data = new FormData(event.currentTarget)
        const read = (name: DetailsField) => String(data.get(name) ?? "")
        onSubmit({
          legalName: read("legalName"),
          preferredName: read("preferredName"),
          phone: read("phone"),
          email: read("email"),
          address: read("address"),
          company: read("company"),
          notes: read("notes"),
        })
      }}
      className="motion-safe:animate-rise"
    >
      <PanelBody className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-tint px-4 py-3 ring-1 ring-tint-border">
          <div className="flex items-center gap-3 text-sm">
            <IconCalendarEvent
              aria-hidden
              className="size-5 shrink-0 text-brand"
            />
            <div className="flex flex-col gap-0.5">
              <p className="font-medium">{summary}</p>
              {visitCosts(services).map((cost) => (
                <p key={cost} className="text-muted-foreground">
                  {cost}
                </p>
              ))}
            </div>
          </div>
          <Button variant="link" className="h-auto px-0" onClick={onChangeTime}>
            {copy.change}
          </Button>
        </div>
        <FlowNotice notice={notice} />
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            {...field("legalName")}
            label={fields.legalName}
            hint={fields.legalNameHint}
            autoComplete="name"
          />
          <TextField
            {...field("preferredName")}
            label={fields.preferredName}
            autoComplete="nickname"
          />
          <TextField
            {...field("phone")}
            type="tel"
            label={fields.phone}
            autoComplete="tel"
          />
          <TextField
            {...field("email")}
            type="email"
            label={fields.email}
            autoComplete="email"
          />
          <TextField
            {...field("address")}
            label={fields.visitAddress}
            hint={fields.visitAddressHint}
            autoComplete="street-address"
          />
          <TextField
            {...field("company")}
            label={fields.company}
            autoComplete="organization"
            isOptional
          />
        </div>
        <TextField
          {...field("notes")}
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
        <Button type="submit" size="lg" disabled={isChecking || isWaiting}>
          {isChecking ? copy.review.checking : copy.review.submit}
        </Button>
      </PanelFooter>
    </form>
  )
}
