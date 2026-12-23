import {
  sampleHours,
  schedulePicker,
  serviceAreas,
  type ServiceArea,
} from "@/content"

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

/** "2026-12-21" to "Mon, Dec 21" */
export const formatDate = (iso: string) =>
  dateLabel.format(new Date(`${iso}T00:00:00Z`))

/** "Mon, Dec 21 at 9:00 a.m." */
export const formatVisit = (iso: string, time: string) =>
  `${formatDate(iso)} at ${formatTime(time)}`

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

export const findArea = <Area extends ServiceArea>(
  city: string | undefined,
  areas: Area[]
) => areas.find((area) => area.city === city)

const timeLabel = new Intl.DateTimeFormat(LOCALE, {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
})

/** "09:30" to "9:30 a.m." */
export const formatTime = (time: string) =>
  timeLabel.format(new Date(`1970-01-01T${time}:00Z`))

/** "9:00 a.m. to 5:00 p.m." for an area. */
export const areaHours = (area: ServiceArea) =>
  schedulePicker.timeRange(
    formatTime(area.start || sampleHours.start),
    formatTime(area.end || sampleHours.end)
  )

/** A day a city can be booked, with the times still free ("09:00"). */
export type OpenDay = { date: string; times: string[] }

/** A city with its open days worked out, ready to show. */
export type CityAvailability = ServiceArea & { days: OpenDay[] }

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}
const toTime = (minutes: number) =>
  [Math.floor(minutes / 60), minutes % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":")

/** Every start time in an area's hours that leaves room for a full visit. */
export function visitTimes(area: ServiceArea) {
  const start = toMinutes(area.start || sampleHours.start)
  const end = toMinutes(area.end || sampleHours.end)
  const times: string[] = []
  for (
    let time = start;
    time + serviceAreas.slotMinutes <= end;
    time += serviceAreas.slotMinutes
  ) {
    times.push(toTime(time))
  }
  return times
}

/** One key for a day and time, to look up what's taken. */
export const slotKey = (date: string, time: string) => `${date} ${time}`

/**
 * The days an area can be booked, starting tomorrow, with their free times.
 * Skips days off, the admin's pause and days with nothing free.
 */
export function openDays(
  today: string,
  area: ServiceArea,
  { blocked, taken }: { blocked?: Blocked; taken?: Set<string> } = {}
): OpenDay[] {
  const day = new Date(`${today}T00:00:00Z`)
  const allTimes = visitTimes(area)
  const days: OpenDay[] = []
  for (let ahead = 0; ahead < serviceAreas.bookingWindowDays; ahead++) {
    day.setUTCDate(day.getUTCDate() + 1)
    const date = toIsoDate(day)
    if (
      !area.weekdays.includes(day.getUTCDay()) ||
      serviceAreas.closedDays.includes(date.slice(5)) ||
      isBlocked(date, blocked)
    ) {
      continue
    }
    const times = allTimes.filter((time) => !taken?.has(slotKey(date, time)))
    if (times.length > 0) days.push({ date, times })
  }
  return days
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

const utc = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(LOCALE, { ...options, timeZone: "UTC" })
const fullDateLabel = utc({ weekday: "long", month: "long", day: "numeric" })
const monthLabel = utc({ month: "long", year: "numeric" })

/** "2026-12-21" to "Monday, December 21" */
export const formatFullDate = (iso: string) =>
  fullDateLabel.format(new Date(`${iso}T00:00:00Z`))

/** "2026-12" to "December 2026" */
export const formatMonth = (month: string) =>
  monthLabel.format(new Date(`${month}-01T00:00:00Z`))

/** "2026-12" plus 1 is "2027-01". */
export function addMonths(month: string, count: number) {
  const date = new Date(`${month}-01T00:00:00Z`)
  date.setUTCMonth(date.getUTCMonth() + count)
  return toIsoDate(date).slice(0, 7)
}

/** A month's dates, and how many weekdays come before its first (from Sunday). */
export function monthDays(month: string) {
  const day = new Date(`${month}-01T00:00:00Z`)
  const offset = day.getUTCDay()
  const days: string[] = []
  while (toIsoDate(day).startsWith(month)) {
    days.push(toIsoDate(day))
    day.setUTCDate(day.getUTCDate() + 1)
  }
  return { offset, days }
}
