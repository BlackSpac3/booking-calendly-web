"use client"

import { useUrgentSend } from "@/components/booking/booking-context"
import {
  PanelBody,
  PanelFooter,
  PanelHeader,
  Received,
  type ModalParts,
} from "@/components/booking/panel-parts"
import { FormNotices } from "@/components/forms/form-notices"
import { CityField } from "@/components/forms/city-field"
import { TextField } from "@/components/forms/text-field"
import { Button } from "@/components/ui/button"
import { booking, bookingModal as copy, forms } from "@/content"
import { useEnquiryForm } from "@/hooks/use-enquiry-form"
import { urgentFormSchema } from "@/lib/schemas/enquiry.schema"

const { fields } = forms

/** The short form for deadlines. Also what's offered while bookings are paused. */
export function UrgentForm({
  parts,
  title,
  description,
  notice,
  city,
  onBack,
  onClose,
}: {
  parts: ModalParts
  title: string
  description?: string
  notice?: React.ReactNode
  city?: string
  onBack?: () => void
  onClose: () => void
}) {
  const { onSubmit, isPending, isSent, errors, formError } = useEnquiryForm(
    urgentFormSchema,
    ({ deadline, need, phone, city, ...values }) => ({
      ...values,
      service: forms.enquiry.urgentService,
      message: need || forms.enquiry.urgentService,
      extras: [
        [forms.enquiry.neededBy, deadline],
        [forms.enquiry.phone, phone],
        [forms.enquiry.city, city],
      ],
    }),
    useUrgentSend()
  )
  if (isSent) {
    return (
      <Received parts={parts} {...booking.urgentReceived} onClose={onClose} />
    )
  }
  return (
    <>
      <PanelHeader
        parts={parts}
        title={title}
        description={description}
        // Leaving mid-send would hide the outcome and invite a second one.
        onBack={isPending ? undefined : onBack}
      />
      <form noValidate onSubmit={onSubmit} aria-label={copy.urgent.title}>
        <PanelBody className="relative flex flex-col gap-6">
          {notice}
          <FormNotices error={formError} />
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
            <CityField defaultValue={city} error={errors.city} />
            <TextField
              name="deadline"
              label={fields.deadline}
              error={errors.deadline}
            />
          </div>
          <TextField
            name="need"
            label={fields.need}
            error={errors.message}
            isMultiline
            isOptional
          />
          <p className="text-sm text-muted-foreground">{booking.privacyNote}</p>
        </PanelBody>
        <PanelFooter className="justify-end">
          <Button type="submit" size="lg" disabled={isPending}>
            {isPending ? forms.sending : copy.urgent.submit}
          </Button>
        </PanelFooter>
      </form>
    </>
  )
}
