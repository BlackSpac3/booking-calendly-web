"use client"

import { requestUrgent } from "@/app/actions/booking"
import {
  PanelBody,
  PanelFooter,
  PanelHeader,
  Received,
  type ModalParts,
} from "@/components/booking/panel-parts"
import { FormNotices } from "@/components/forms/form-notices"
import { SelectField } from "@/components/forms/select-field"
import { TextField } from "@/components/forms/text-field"
import { useFormAction } from "@/components/forms/use-form-action"
import { Button } from "@/components/ui/button"
import { booking, bookingModal as copy, cities, forms } from "@/content"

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
  const { state, onSubmit, isPending } = useFormAction(requestUrgent)
  const errors = state.errors ?? {}
  if (state.status === "sent") {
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
        onBack={onBack}
      />
      <form noValidate onSubmit={onSubmit} aria-label={copy.urgent.title}>
        <PanelBody className="relative flex flex-col gap-6">
          {notice}
          <FormNotices state={state} />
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
            <SelectField
              name="city"
              label={fields.city}
              placeholder={fields.cityPlaceholder}
              defaultValue={city && cities.includes(city) ? city : ""}
              error={errors.city}
              options={cities.map((item) => ({ value: item, label: item }))}
            />
            <TextField
              name="deadline"
              label={fields.deadline}
              error={errors.deadline}
            />
          </div>
          <TextField name="need" label={fields.need} isMultiline isOptional />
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
