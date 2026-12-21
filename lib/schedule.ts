import { schedulePicker, serviceAreas, type ServiceArea } from "@/content"

const TIME_ZONE = "America/Vancouver"
const LOCALE = "en-CA"

/** A Sunday, used to name the weekdays (0 is Sunday). */
const SUNDAY = Date.UTC(2026, 0, 4)
const weekdayName = (day: number, style: "long" | "short") =>
  new Intl.DateTimeFormat(LOCALE, { weekday: style, timeZone: "UTC" }).format(
    SUNDAY + day * 86_400_000
  )

export const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6].map((day) => ({
  day,
  name: weekdayName(day, "long"),
  short: weekdayName(day, "short"),
}))

const dateLabel = new Intl.DateTimeFormat(LOCALE, {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

/** "Mon, Dec 21" */
export const formatDate = (date: Date) => dateLabel.format(date)

/** "2026-12-21" */
export const toIsoDate = (date: Date) => date.toISOString().slice(0, 10)

/** Today in Langley as YYYY-MM-DD. */
export function todayInLangley() {
  return new Intl.DateTimeFormat(LOCALE, { timeZone: TIME_ZONE }).format(
    new Date()
  )
}

/** Dates bookings are closed, from the admin's pause. YYYY-MM-DD, inclusive. */
export type Blocked = { from: string; to: string }

export const isBlocked = (iso: string, blocked?: Blocked) =>
  Boolean(
    blocked?.from && iso >= blocked.from && (!blocked.to || iso <= blocked.to)
  )

export const findArea = (
  city: string | undefined,
  areas: ServiceArea[] = serviceAreas.areas
) => areas.find((area) => area.city === city)

const timeLabel = new Intl.DateTimeFormat(LOCALE, {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
})

/** "09:30" to "9:30 a.m." */
export const formatTime = (time: string) =>
  timeLabel.format(new Date(`1970-01-01T${time}:00Z`))

/** "every Monday and Wednesday, 9:00 a.m. to 5:00 p.m." pieces for an area. */
export const areaHours = (area: ServiceArea) =>
  area.start && area.end
    ? schedulePicker.timeRange(formatTime(area.start), formatTime(area.end))
    : ""

/** The next visits on these weekdays, starting tomorrow and skipping days off. */
export function nextDates(
  today: string,
  weekdays: number[],
  count: number,
  blocked?: Blocked
) {
  const day = new Date(`${today}T00:00:00Z`)
  const dates: Date[] = []
  for (let tries = 0; dates.length < count && tries < 366; tries++) {
    day.setUTCDate(day.getUTCDate() + 1)
    const iso = toIsoDate(day)
    const isClosed =
      serviceAreas.closedDays.includes(iso.slice(5)) || isBlocked(iso, blocked)
    if (weekdays.includes(day.getUTCDay()) && !isClosed) {
      dates.push(new Date(day))
    }
  }
  return dates
}

/** "Monday and Wednesday" */
export function listDays(weekdays: number[]) {
  const names = weekdays.map((day) => WEEKDAYS[day].name)
  return names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`
    : names[0]
}

/** Each weekday with the cities we visit on it. */
export const weekOverview = (areas: ServiceArea[]) =>
  WEEKDAYS.map(({ day, name }) => ({
    name,
    cities: areas
      .filter((area) => area.weekdays.includes(day))
      .map((area) => area.city),
  })).filter((entry) => entry.cities.length > 0)
