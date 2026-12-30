/**
 * Dates are text like "2030-01-07" and months "2030-01", with no timezone, so
 * the browser's own timezone never moves a visit to another day.
 */
const LOCALE = "en-CA"
const utc = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(LOCALE, { ...options, timeZone: "UTC" })

const dateLabel = utc({ weekday: "short", month: "short", day: "numeric" })
const fullDateLabel = utc({ weekday: "long", month: "long", day: "numeric" })
const monthLabel = utc({ month: "long", year: "numeric" })
const timeLabel = utc({ hour: "numeric", minute: "2-digit" })

const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`)

/** "2026-12-21" */
export const toIsoDate = (date: Date) => date.toISOString().slice(0, 10)

/** Whether text such as a link's "2026-12-21" is a date that exists. */
export function isRealDate(text: string) {
  const date = toDate(text)
  return !Number.isNaN(date.getTime()) && toIsoDate(date) === text
}

/** "2026-12-21" to "Mon, Dec 21" */
export const formatDate = (iso: string) => dateLabel.format(toDate(iso))

/** "2026-12-21" to "Monday, December 21" */
export const formatFullDate = (iso: string) => fullDateLabel.format(toDate(iso))

/** "2026-12" to "December 2026" */
export const formatMonth = (month: string) =>
  monthLabel.format(toDate(`${month}-01`))

/** "09:30" to "9:30 a.m." */
export const formatTime = (time: string) =>
  timeLabel.format(new Date(`1970-01-01T${time}:00Z`))

/** "Mon, Dec 21 at 9:00 a.m." */
export const formatVisit = (iso: string, time: string) =>
  `${formatDate(iso)} at ${formatTime(time)}`

/** The date right now in a timezone, such as "America/Vancouver". */
export const todayIn = (timeZone: string, now = new Date()) =>
  new Intl.DateTimeFormat(LOCALE, { timeZone }).format(now)

/** "America/St_Johns" to "St Johns time" */
export const zoneLabel = (timeZone: string) =>
  `${timeZone.split("/").at(-1)?.replaceAll("_", " ")} time`

export function addDays(iso: string, count: number) {
  const date = toDate(iso)
  date.setUTCDate(date.getUTCDate() + count)
  return toIsoDate(date)
}

/** "2026-12" plus 1 is "2027-01". */
export function addMonths(month: string, count: number) {
  const date = toDate(`${month}-01`)
  date.setUTCMonth(date.getUTCMonth() + count)
  return toIsoDate(date).slice(0, 7)
}

/** The weekdays from Sunday, which is day 0. 4 January 2026 was a Sunday. */
export const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6].map((day) => {
  const date = toDate(addDays("2026-01-04", day))
  return {
    day,
    name: utc({ weekday: "long" }).format(date),
    short: utc({ weekday: "short" }).format(date),
  }
})

/** A month's dates, and how many weekdays come before its first (from Sunday). */
export function monthDays(month: string) {
  const first = `${month}-01`
  const days: string[] = []
  for (let day = first; day.startsWith(month); day = addDays(day, 1)) {
    days.push(day)
  }
  return { offset: toDate(first).getUTCDay(), days }
}

/** 150 to "2 hours 30 minutes" */
export function formatDuration(minutes: number) {
  const count = (amount: number, unit: string) =>
    amount > 0 && `${amount} ${unit}${amount === 1 ? "" : "s"}`
  return [
    count(Math.floor(minutes / 60), "hour"),
    count(minutes % 60, "minute"),
  ]
    .filter(Boolean)
    .join(" ")
}
