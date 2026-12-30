"use client"

import { IconArrowRight } from "@tabler/icons-react"
import { useEffect, useEffectEvent, useId, useRef } from "react"

import { MonthCalendar } from "@/components/booking/month-calendar"
import { PanelBody, PanelFooter } from "@/components/booking/panel-parts"
import { PeopleField } from "@/components/booking/people-field"
import { ErrorNote } from "@/components/forms/form-notices"
import { SelectField } from "@/components/forms/select-field"
import { Swap } from "@/components/motion/swap"
import { PhoneButton } from "@/components/site/live-details"
import { Button } from "@/components/ui/button"
import { booking, bookingModal as copy } from "@/content"
import { getFieldErrors } from "@/lib/api/api-error"
import { nextMove } from "@/lib/api/next-move"
import { bringIntoView } from "@/lib/bring-into-view"
import type { Slot } from "@/lib/api/routes/bookings/booking-routes.types"
import {
  addDays,
  addMonths,
  formatDate,
  formatMonth,
  todayIn,
  zoneLabel,
} from "@/lib/dates"
import {
  formatSlot,
  isStillOpen,
  slotLabels,
  toAvailabilityParams,
  toPeople,
} from "@/lib/slots"
import { useAvailabilityQuery } from "@/queries/bookings/use-booking-queries"
import { useTimezonesQuery } from "@/queries/site/use-site-queries"

/** What was picked on this screen. Kept by the flow, so going back is safe. */
export type TimeChoice = {
  /** As typed. */
  people: string
  /** Blank for visit time. */
  viewerTimezone: string
  /** The month on show, as "2030-01". */
  month: string
  /** The day on show, as "2030-01-07". */
  date: string
  slot: Slot | null
}

export type TimeProblem = "slot-taken" | "timezone-refused"

/** The first and last months people can look at. */
export function bookingMonths(businessTimezone: string) {
  const today = todayIn(businessTimezone)
  return {
    today,
    firstMonth: today.slice(0, 7),
    lastMonth: addDays(today, booking.windowDays).slice(0, 7),
  }
}

/** How many people, then an open day and time for them. */
export function TimeStep({
  cityId,
  serviceIds,
  businessTimezone,
  value,
  problem,
  onChange,
  onProblem,
  onPaused,
  onNext,
}: {
  cityId: number
  serviceIds: number[]
  businessTimezone: string
  value: TimeChoice
  problem?: TimeProblem
  onChange: (changes: Partial<TimeChoice>) => void
  /** Clears what no longer works, and says so. */
  onProblem: (problem: TimeProblem) => void
  onPaused: () => void
  onNext: () => void
}) {
  const id = useId()
  const { month, date, slot, viewerTimezone } = value
  const { today, firstMonth, lastMonth } = bookingMonths(businessTimezone)
  const people = toPeople(value.people)
  const timezones = useTimezonesQuery()
  const search = useAvailabilityQuery(
    toAvailabilityParams({
      cityId,
      serviceIds,
      people: people ?? 1,
      month,
      today,
      viewerTimezone,
    }),
    { enabled: people !== null }
  )

  // Times already on screen stay there if refreshing them fails.
  const failure = search.data ? null : search.error
  const move = failure && nextMove(failure, "search")
  const refused = getFieldErrors(failure)
  const peopleError =
    people === null ? copy.people.invalid : (refused.people ?? undefined)
  const isGone =
    slot !== null &&
    search.data !== undefined &&
    !isStillOpen(slot, search.data.days, month)

  const report = useEffectEvent(() => {
    if (move === "closed") onPaused()
    else if (refused.viewer_timezone && viewerTimezone) {
      onProblem("timezone-refused")
    } else if (isGone) onProblem("slot-taken")
  })
  useEffect(() => report(), [failure, isGone])

  const openDays =
    people === null
      ? []
      : (search.data?.days.filter(({ slots }) => slots.length > 0) ?? [])
  const day = openDays.find(({ service_date }) => service_date === date)
  const visitZone = zoneLabel(businessTimezone)
  const visitLabels = slotLabels(day?.slots ?? [], "service")
  const viewerLabels = slotLabels(day?.slots ?? [], "viewer")

  const changeMonth = (next: string) => onChange({ month: next })

  // "See January" and "Try again" disappear once they've worked. Focus then
  // goes to the month they brought up.
  const monthRef = useRef<HTMLParagraphElement>(null)
  const isLeavingButton = useRef(false)
  useEffect(() => {
    if (!isLeavingButton.current || !monthRef.current) return
    isLeavingButton.current = false
    monthRef.current.focus()
  }, [month, failure])

  return (
    <>
      <PanelBody className="flex flex-col gap-6 motion-safe:animate-rise">
        {problem === "slot-taken" && <ErrorNote>{booking.timeError}</ErrorNote>}
        <div className="grid gap-6 sm:grid-cols-2">
          <PeopleField
            value={value.people}
            error={peopleError}
            onChange={(next) => onChange({ people: next, slot: null })}
          />
          {timezones.data && (
            <SelectField
              name="viewerTimezone"
              label={copy.timezone.label}
              emptyLabel={copy.timezone.visitTime(visitZone)}
              options={timezones.data
                .filter((zone) => zone !== businessTimezone)
                .map((zone) => ({
                  value: zone,
                  label: zone.replaceAll("_", " "),
                }))}
              value={viewerTimezone}
              onChange={(next) =>
                onChange({ viewerTimezone: next, slot: null })
              }
              error={
                problem === "timezone-refused"
                  ? copy.timezone.refused
                  : undefined
              }
            />
          )}
        </div>

        {failure && !refused.people ? (
          <div className="flex flex-col items-start gap-4 border-t pt-6">
            <p role="alert">{copy.times.failed}</p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={() => {
                  isLeavingButton.current = true
                  void search.refetch()
                }}
              >
                {copy.failed.retry}
              </Button>
              <PhoneButton variant="outline" size="lg" />
            </div>
          </div>
        ) : (
          <div className="grid gap-6 border-t pt-6 md:grid-cols-[1.15fr_1fr] md:gap-8">
            <MonthCalendar
              monthRef={monthRef}
              month={month}
              firstMonth={firstMonth}
              lastMonth={lastMonth}
              onMonthChange={changeMonth}
              dates={openDays.map(({ service_date }) => service_date)}
              value={date}
              onChange={(next) => onChange({ date: next, slot: null })}
            />
            <fieldset
              aria-live="polite"
              className="min-w-0 border-t pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8"
            >
              <legend className="sr-only">{copy.times.title}</legend>
              <p aria-hidden className="font-medium md:pt-2">
                {copy.times.title}
              </p>
              {refused.people ? (
                <div className="flex flex-col items-start gap-4">
                  <Hint>{copy.people.refused}</Hint>
                  <PhoneButton variant="outline" />
                </div>
              ) : people === null ? (
                <Hint>{copy.people.needed}</Hint>
              ) : search.isPending ? (
                <Hint>{copy.times.loading}</Hint>
              ) : openDays.length === 0 ? (
                <div className="flex flex-col items-start gap-4">
                  <Hint>{copy.times.noDays(formatMonth(month))}</Hint>
                  {month < lastMonth ? (
                    <Button
                      variant="outline"
                      onClick={() => {
                        isLeavingButton.current = true
                        changeMonth(addMonths(month, 1))
                      }}
                    >
                      {copy.times.seeMonth(formatMonth(addMonths(month, 1)))}
                    </Button>
                  ) : (
                    <PhoneButton variant="outline" />
                  )}
                </div>
              ) : (
                <Swap
                  swapKey={day?.service_date ?? ""}
                  className="flex flex-col gap-4 pt-1"
                >
                  <p className="text-sm text-muted-foreground">
                    {day ? formatDate(day.service_date) : copy.times.pickDay}
                  </p>
                  {day && viewerTimezone && (
                    <p className="text-sm text-muted-foreground">
                      {copy.timezone.both(visitZone, zoneLabel(viewerTimezone))}
                    </p>
                  )}
                  {day && (
                    // On phones these are below the calendar.
                    <div
                      ref={bringIntoView}
                      className="grid grid-cols-3 gap-2 md:grid-cols-2"
                    >
                      {day.slots.map((item) => (
                        <label
                          key={item.start_utc}
                          className="relative flex cursor-pointer flex-col justify-center rounded-xl border px-2 py-2.5 text-center text-sm font-medium transition-colors duration-150 hover:border-foreground/30 has-checked:border-transparent has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-popover"
                        >
                          <input
                            type="radio"
                            name={`${id}time`}
                            value={item.start_utc}
                            checked={item.start_utc === slot?.start_utc}
                            onChange={() => onChange({ slot: item })}
                            className="sr-only"
                          />
                          {visitLabels[item.start_utc]}
                          {viewerTimezone && (
                            <span className="text-xs font-normal">
                              {viewerLabels[item.start_utc]}
                            </span>
                          )}
                        </label>
                      ))}
                    </div>
                  )}
                </Swap>
              )}
            </fieldset>
          </div>
        )}
      </PanelBody>
      <PanelFooter>
        <p aria-live="polite" className="text-sm font-medium">
          {slot && formatSlot(slot, "service")}
        </p>
        <Button
          size="lg"
          disabled={!slot || people === null}
          onClick={onNext}
          className="shrink-0"
        >
          {copy.next}
          <IconArrowRight data-icon="inline-end" className="size-4" />
        </Button>
      </PanelFooter>
    </>
  )
}

function Hint({ children }: { children: string }) {
  return <p className="pt-1 text-sm text-muted-foreground">{children}</p>
}
