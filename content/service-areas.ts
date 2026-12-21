export type ServiceArea = {
  city: string
  /** 0 is Sunday. */
  weekdays: number[]
  /** Same days every week (Langley's locked calendar). */
  isFixed: boolean
  /** Time window as HH:MM, 24-hour. Empty until the client sets it. */
  start: string
  end: string
}

/**
 * Where we go and on which weekdays (0 is Sunday). Cities with `isFixed` keep
 * the same days every week; the others rotate.
 * TODO(client): the real cities and days. While `isSample` is true the page says so.
 */
export const serviceAreas = {
  isSample: true,
  sampleNote: "Sample schedule. Real days are coming soon.",
  /** Days we never visit, as MM-DD. TODO(client): add your other days off. */
  closedDays: ["12-25", "01-01"],
  /** Starting values. The admin page edits a live copy. */
  areas: [
    { city: "Langley", weekdays: [1, 3], isFixed: true, start: "", end: "" },
    { city: "Aldergrove", weekdays: [3], isFixed: false, start: "", end: "" },
    {
      city: "Surrey and Cloverdale",
      weekdays: [2],
      isFixed: false,
      start: "",
      end: "",
    },
    { city: "Abbotsford", weekdays: [4], isFixed: false, start: "", end: "" },
    { city: "Maple Ridge", weekdays: [5], isFixed: false, start: "", end: "" },
    { city: "Chilliwack", weekdays: [4], isFixed: false, start: "", end: "" },
  ] satisfies ServiceArea[] as ServiceArea[],
}

export const cities = serviceAreas.areas.map((area) => area.city)

/** "Langley, Aldergrove and Chilliwack" */
export const cityList = `${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}`

/** Labels in the city and day picker, on the home and Book pages. */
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
