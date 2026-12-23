export type ServiceArea = {
  city: string
  /** 0 is Sunday. */
  weekdays: number[]
  /** Same days every week (Langley's locked calendar). */
  isFixed: boolean
  /** Time window as HH:MM, 24-hour. Blank means `sampleHours`. */
  start: string
  end: string
}

/** TODO(client): the real hours in each city. */
export const sampleHours = { start: "09:00", end: "17:00" }

/**
 * Where we go and on which weekdays (0 is Sunday). Cities with `isFixed` keep
 * the same days every week; the others rotate.
 * TODO(client): the real cities and days. While `isSample` is true the page says so.
 */
export const serviceAreas = {
  isSample: true,
  sampleNote: "Sample schedule. Real days and times are coming soon.",
  /** Days we never visit, as MM-DD. TODO(client): add your other days off. */
  closedDays: ["12-25", "01-01"],
  /** Minutes kept for each visit. TODO(client): the real visit length. */
  slotMinutes: 60,
  /** How far ahead people can book, in days. */
  bookingWindowDays: 90,
  /** Starting values. The admin page edits a live copy. */
  areas: [
    { city: "Langley", weekdays: [1, 3], isFixed: true, ...sampleHours },
    { city: "Aldergrove", weekdays: [3], isFixed: false, ...sampleHours },
    {
      city: "Surrey and Cloverdale",
      weekdays: [2],
      isFixed: false,
      ...sampleHours,
    },
    { city: "Abbotsford", weekdays: [4], isFixed: false, ...sampleHours },
    { city: "Maple Ridge", weekdays: [5], isFixed: false, ...sampleHours },
    { city: "Chilliwack", weekdays: [4], isFixed: false, ...sampleHours },
  ] satisfies ServiceArea[] as ServiceArea[],
}

export const cities = serviceAreas.areas.map((area) => area.city)

/** "Langley, Aldergrove and Chilliwack" */
export const cityList = `${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}`

/** Labels in the home page's city and day picker. */
export const schedulePicker = {
  cityLabel: "Your city",
  daysLabel: "Days we visit",
  datesLabel: "Next dates",
  weekTitle: "The week at a glance",
  fixedDays: "Every",
  rotatingDays: "Usually",
  rotatingSuffix: ", on a rotating schedule",
  /** "9 am to 5 pm" */
  timeRange: (start: string, end: string) => `${start} to ${end}`,
  bookDate: (date: string) => `Book ${date}`,
  bookCity: (city: string) => `Book in ${city}`,
  elsewhere: "Somewhere else? Ask us",
  /** Screen readers hear the day name, then one of these. */
  visitDay: "we visit",
  noVisitDay: "no visit",
  noDates: "No dates are open yet. Call us and we'll find one.",
}
