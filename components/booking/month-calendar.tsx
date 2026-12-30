"use client"

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react"
import { useId } from "react"

import { Button } from "@/components/ui/button"
import { bookingModal } from "@/content"
import {
  WEEKDAYS,
  addMonths,
  formatFullDate,
  formatMonth,
  monthDays,
} from "@/lib/dates"

const copy = bookingModal.calendar
const cellClass =
  "grid aspect-square w-full max-w-11 place-items-center text-sm"

/**
 * One month at a time. Open days are radio buttons, so arrow keys move between
 * them; every other day is muted text that can't be reached.
 */
export function MonthCalendar({
  month,
  firstMonth,
  lastMonth,
  onMonthChange,
  dates,
  value,
  onChange,
  monthRef,
}: {
  /** All three as YYYY-MM. */
  month: string
  firstMonth: string
  lastMonth: string
  onMonthChange: (month: string) => void
  /** The month's open days as YYYY-MM-DD. Empty while they load. */
  dates: string[]
  value: string
  onChange: (date: string) => void
  /** The month's name, to move focus to. */
  monthRef: React.Ref<HTMLParagraphElement>
}) {
  const id = useId()
  const { offset, days } = monthDays(month)
  return (
    <fieldset className="flex min-w-0 flex-col gap-3">
      <legend className="sr-only">{copy.label}</legend>
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          aria-label={copy.previous}
          disabled={month <= firstMonth}
          onClick={() => onMonthChange(addMonths(month, -1))}
        >
          <IconChevronLeft className="size-5" />
        </Button>
        <p
          ref={monthRef}
          tabIndex={-1}
          aria-live="polite"
          className="font-medium outline-none"
        >
          {formatMonth(month)}
        </p>
        <Button
          variant="ghost"
          size="icon"
          aria-label={copy.next}
          disabled={month >= lastMonth}
          onClick={() => onMonthChange(addMonths(month, 1))}
        >
          <IconChevronRight className="size-5" />
        </Button>
      </div>
      {/* Six rows of height on wide screens, so months don't shift the layout. */}
      <div className="grid grid-cols-7 content-start justify-items-center gap-y-0.5 md:min-h-77">
        {WEEKDAYS.map((day) => (
          <span
            key={day.day}
            aria-hidden
            className="pb-1.5 text-xs text-muted-foreground"
          >
            {day.short}
          </span>
        ))}
        {days.map((date, index) => {
          const style =
            index === 0 ? { gridColumnStart: offset + 1 } : undefined
          const number = Number(date.slice(8))
          if (!dates.includes(date)) {
            return (
              <span
                key={date}
                aria-hidden
                style={style}
                className={`${cellClass} text-muted-foreground/45`}
              >
                {number}
              </span>
            )
          }
          return (
            <label
              key={date}
              style={style}
              className={`${cellClass} relative cursor-pointer rounded-full font-semibold transition-colors duration-150 hover:bg-tint has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-popover`}
            >
              <input
                type="radio"
                name={`${id}day`}
                value={date}
                checked={date === value}
                onChange={() => onChange(date)}
                aria-label={formatFullDate(date)}
                className="sr-only"
              />
              {number}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
