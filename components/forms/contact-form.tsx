"use client"

import { useState } from "react"

import { contactPage } from "@/app/contact/content"
import { sendMessage } from "@/app/contact/actions"
import { FormNotices, SentPanel } from "@/components/forms/form-notices"
import { SelectField } from "@/components/forms/select-field"
import { TextField } from "@/components/forms/text-field"
import { useFormAction } from "@/components/forms/use-form-action"
import { Button } from "@/components/ui/button"
import { booking, cities, contactTopics, forms } from "@/content"

const { fields } = forms

/** Remounts the form after "Send another", so it starts fresh. */
export function ContactForm({ topic }: { topic?: string }) {
  const [round, setRound] = useState(0)
  return (
    <ContactFormRound
      key={round}
      topic={topic}
      onReset={() => setRound(round + 1)}
    />
  )
}

function ContactFormRound({
  topic,
  onReset,
}: {
  topic?: string
  onReset: () => void
}) {
  const { state, onSubmit, isPending } = useFormAction(sendMessage)
  const errors = state.errors ?? {}
  if (state.status === "sent") {
    return <SentPanel {...contactPage.form.sent} onReset={onReset} />
  }
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="contact-form-title"
      className="relative flex flex-col gap-6 rounded-3xl surface p-7 sm:p-10"
    >
      <h2
        id="contact-form-title"
        className="text-2xl font-medium tracking-tight"
      >
        {contactPage.form.title}
      </h2>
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
          isOptional
        />
        <TextField
          name="email"
          type="email"
          label={fields.email}
          autoComplete="email"
          error={errors.email}
        />
        <TextField
          name="phone"
          type="tel"
          label={fields.phone}
          autoComplete="tel"
          isOptional
          error={errors.phone}
        />
        <SelectField
          name="topic"
          label={fields.topic}
          defaultValue={
            contactTopics.some((item) => item.id === topic) ? topic : "general"
          }
          options={contactTopics.map((item) => ({
            value: item.id,
            label: item.label,
          }))}
        />
        <SelectField
          name="city"
          label={fields.city}
          emptyLabel={fields.cityPlaceholder}
          isOptional
          options={cities.map((city) => ({ value: city, label: city }))}
        />
      </div>
      <TextField
        name="message"
        label={fields.message}
        isMultiline
        error={errors.message}
      />
      <p className="text-sm text-muted-foreground">{booking.privacyNote}</p>
      <Button
        type="submit"
        size="lg"
        disabled={isPending}
        className="self-start"
      >
        {isPending ? forms.sending : contactPage.form.submit}
      </Button>
    </form>
  )
}
