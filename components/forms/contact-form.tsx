"use client"

import { useState } from "react"

import { contactPage } from "@/app/contact/content"
import { CityField } from "@/components/forms/city-field"
import { FormNotices, SentPanel } from "@/components/forms/form-notices"
import { SelectField } from "@/components/forms/select-field"
import { TextField } from "@/components/forms/text-field"
import { Button } from "@/components/ui/button"
import { booking, contactTopics, forms } from "@/content"
import { useEnquiryForm } from "@/hooks/use-enquiry-form"
import { contactFormSchema } from "@/lib/schemas/enquiry.schema"
import { useSendEnquiryMutation } from "@/queries/enquiries/use-enquiry-mutations"

const { fields } = forms
const general = contactTopics[0]
const findTopic = (id: string | undefined) =>
  contactTopics.find((topic) => topic.id === id) ?? general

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
  const { onSubmit, isPending, isSent, errors, formError } = useEnquiryForm(
    contactFormSchema,
    ({ topic, phone, city, ...values }) => ({
      ...values,
      service: findTopic(topic).label,
      extras: [
        [forms.enquiry.phone, phone],
        [forms.enquiry.city, city],
      ],
    }),
    useSendEnquiryMutation()
  )
  if (isSent) {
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
          defaultValue={findTopic(topic).id}
          error={errors.topic}
          options={contactTopics.map((item) => ({
            value: item.id,
            label: item.label,
          }))}
        />
        <CityField isOptional />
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
