"use client"

import { useState } from "react"

import { bookPage } from "@/app/book/content"
import { requestUrgent } from "@/app/book/actions"
import { FormNotices, SentPanel } from "@/components/forms/form-notices"
import { SelectField } from "@/components/forms/select-field"
import { TextField } from "@/components/forms/text-field"
import { useFormAction } from "@/components/forms/use-form-action"
import { Button } from "@/components/ui/button"
import { booking, cities, forms } from "@/content"

const { fields } = forms

/** Remounts the form after "Send another", so it starts fresh. */
export function UrgentForm({ city }: { city?: string }) {
  const [round, setRound] = useState(0)
  return (
    <UrgentFormRound
      key={round}
      city={round === 0 ? city : undefined}
      onReset={() => setRound(round + 1)}
    />
  )
}

function UrgentFormRound({
  city,
  onReset,
}: {
  city?: string
  onReset: () => void
}) {
  const { state, onSubmit, isPending } = useFormAction(requestUrgent)
  const errors = state.errors ?? {}
  if (state.status === "sent") {
    return <SentPanel {...booking.urgentReceived} onReset={onReset} />
  }
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label={bookPage.tabs.urgent}
      className="relative flex flex-col gap-6 rounded-3xl surface p-7 sm:p-10"
    >
      <p className="max-w-[60ch] leading-relaxed text-muted-foreground">
        {bookPage.urgent.intro}
      </p>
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
          placeholder=""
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
      <Button
        type="submit"
        size="xl"
        disabled={isPending}
        className="self-start"
      >
        {isPending ? forms.sending : bookPage.urgent.submit}
      </Button>
    </form>
  )
}
