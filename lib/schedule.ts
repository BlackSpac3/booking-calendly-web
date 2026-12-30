import {
  booking,
  sampleHours,
  schedulePicker,
  serviceAreas,
  type ServiceArea,
} from "@/content"
import { WEEKDAYS, formatTime, toIsoDate, todayIn } from "@/lib/dates"

export * from "@/lib/dates"

const TIME_ZONE = "America/Vancouver"
/** Today in Langley as YYYY-MM-DD. */
export function todayInLangley() {
  return todayIn(TIME_ZONE)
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
  for (let ahead = 0; ahead < booking.windowDays; ahead++) {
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
