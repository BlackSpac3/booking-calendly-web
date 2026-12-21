"use client"

import { useId, useState } from "react"

import { bookPage } from "@/app/book/content"
import { requestVisit } from "@/app/book/actions"
import { FormNotices, SentPanel } from "@/components/forms/form-notices"
import { SelectField } from "@/components/forms/select-field"
import { TextField } from "@/components/forms/text-field"
import { useFormAction } from "@/components/forms/use-form-action"
import { pillClass } from "@/components/sections/schedule-picker"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { booking, forms, services, type ServiceArea } from "@/content"
import {
  areaHours,
  findArea,
  formatDate,
  listDays,
  nextDates,
  toIsoDate,
  type Blocked,
} from "@/lib/schedule"
import { useToday } from "@/lib/use-today"

const { fields } = forms

type Prefill = { city?: string; date?: string; service?: string }
type Schedule = { areas: ServiceArea[]; blocked?: Blocked }

/** Remounts the form after "Send another", so it starts fresh. */
export function BookingForm({
  areas,
  blocked,
  ...prefill
}: Prefill & Schedule) {
  const [round, setRound] = useState(0)
  return (
    <BookingFormRound
      key={round}
      areas={areas}
      blocked={blocked}
      {...(round === 0 ? prefill : {})}
      onReset={() => setRound(round + 1)}
    />
  )
}

function Step({
  number,
  title,
  children,
}: {
  number: number
  title: string
  children: React.ReactNode
}) {
  const id = useId()
  return (
    <fieldset
      aria-labelledby={id}
      className="flex flex-col gap-6 border-t pt-8 first-of-type:border-t-0 first-of-type:pt-0"
    >
      <h2
        id={id}
        className="flex items-center gap-3 text-xl font-medium tracking-tight"
      >
        <span
          aria-hidden
          className="grid size-8 place-items-center rounded-full panel-gold text-sm"
        >
          {number}
        </span>
        {title}
      </h2>
      {children}
    </fieldset>
  )
}

function BookingFormRound({
  city: initialCity,
  date: initialDate,
  service,
  areas,
  blocked,
  onReset,
}: Prefill & Schedule & { onReset: () => void }) {
  const id = useId()
  const { state, onSubmit, isPending } = useFormAction(requestVisit)
  const errors = state.errors ?? {}
  const [city, setCity] = useState(findArea(initialCity, areas)?.city ?? "")
  const [pickedDate, setPickedDate] = useState(initialDate ?? "")
  const today = useToday()
  const area = findArea(city, areas)
  const dates = area && today ? nextDates(today, area.weekdays, 6, blocked) : []
  const hours = area ? areaHours(area) : ""
  const options = dates.map((date) => ({
    value: toIsoDate(date),
    label: formatDate(date),
  }))
  const date = options.some((option) => option.value === pickedDate)
    ? pickedDate
    : ""

  if (state.status === "sent") {
    return <SentPanel {...booking.received} onReset={onReset} />
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label={bookPage.tabs.visit}
      className="relative flex flex-col gap-8 rounded-3xl surface p-7 sm:p-10"
    >
      <FormNotices state={state} />
      <input
        type="hidden"
        name="dateLabel"
        value={options.find((option) => option.value === date)?.label ?? ""}
      />

      <Step number={1} title={bookPage.steps.where}>
        <div className="flex flex-col gap-3">
          <p id={`${id}city`} className="text-sm font-medium">
            {fields.city}
          </p>
          <div
            role="radiogroup"
            aria-labelledby={`${id}city`}
            className="flex flex-wrap gap-2"
          >
            {areas.map((item) => (
              <label key={item.city} className={pillClass}>
                <input
                  type="radio"
                  name="city"
                  value={item.city}
                  checked={item.city === city}
                  onChange={() => setCity(item.city)}
                  className="sr-only"
                />
                {item.city}
              </label>
            ))}
          </div>
          {errors.city && !city && <FieldError>{errors.city}</FieldError>}
        </div>

        <div className="flex flex-col gap-3" aria-live="polite">
          <p id={`${id}date`} className="text-sm font-medium">
            {fields.date}
            {area && (
              <span className="font-normal text-muted-foreground">
                {" "}
                ({listDays(area.weekdays)}
                {hours && `, ${hours}`})
              </span>
            )}
          </p>
          {area ? (
            <div
              role="radiogroup"
              aria-labelledby={`${id}date`}
              className="flex flex-wrap gap-2"
            >
              {options.map((option) => (
                <label key={option.value} className={pillClass}>
                  <input
                    type="radio"
                    name="date"
                    value={option.value}
                    checked={option.value === date}
                    onChange={() => setPickedDate(option.value)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {bookPage.chooseCityFirst}
            </p>
          )}
          {errors.date && !date && <FieldError>{errors.date}</FieldError>}
        </div>
      </Step>

      <Step number={2} title={bookPage.steps.what}>
        <div className="grid gap-6 sm:grid-cols-[1fr_12rem]">
          <SelectField
            name="service"
            label={fields.service}
            placeholder={fields.servicePlaceholder}
            defaultValue={
              services.some((item) => item.id === service) ? service : ""
            }
            options={services.map((item) => ({
              value: item.id,
              label: item.name,
            }))}
          />
          <TextField
            name="partySize"
            type="number"
            min={1}
            inputMode="numeric"
            label={fields.partySize}
            defaultValue={1}
            isOptional
          />
        </div>
        <TextField
          name="notes"
          label={fields.notes}
          hint={fields.notesHint}
          isMultiline
          isOptional
        />
      </Step>

      <Step number={3} title={bookPage.steps.who}>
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
        </div>
        <TextField
          name="address"
          label={fields.address}
          hint={fields.addressHint}
          autoComplete="street-address"
          isOptional
        />
      </Step>

      <div className="flex flex-col gap-4 border-t pt-8">
        <p className="text-sm text-muted-foreground">{booking.privacyNote}</p>
        <Button
          type="submit"
          size="xl"
          disabled={isPending}
          className="self-start"
        >
          {isPending ? forms.sending : bookPage.submit}
        </Button>
      </div>
    </form>
  )
}
