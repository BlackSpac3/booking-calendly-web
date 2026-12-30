/**
 * A local stand-in for the booking backend, for tests and for trying error
 * states by hand. Run it with `npm run fake-api`, then `npm run dev:fake`.
 *
 * It follows docs/api-specifications in the workspace. The legal name on a
 * booking picks what happens when it is sent:
 *
 *   Taken    the time has just gone
 *   Changed  the first send asks for another review
 *   Closed   booking has just been paused
 *   Busy     too many requests
 *   Timeout  the booking is saved, but the first send never gets an answer
 *
 * An enquiry whose message contains "fail" isn't sent. `FAKE_CLOSED=1` starts
 * with online booking paused, and `FAKE_ABOUT=hidden` with About switched off.
 */
import { randomBytes } from "node:crypto"
import { createServer, type IncomingMessage, type Server } from "node:http"
import { pathToFileURL } from "node:url"

type Answer = { http: number; body: unknown }
type Details = Record<string, unknown>

const ZONE = "America/Vancouver"
const DURATION = 45
const OPEN_DAYS = 60
const DAY_MS = 86_400_000
const START_TIMES = ["09:00", "10:30", "13:00", "14:30"]

// Weekdays each city is open, with Sunday as 0.
const CITIES = [
  { id: 2, name: "Surrey", weekdays: [1, 3, 5] },
  { id: 3, name: "Langley", weekdays: [2, 4] },
  { id: 4, name: "Delta", weekdays: [6] },
]

const SERVICES = [
  {
    id: 2,
    service_name: "commissioner-for-taking-affidavits",
    description: null,
    is_bookable: true,
  },
  {
    id: 1,
    service_name: "fingerprinting-services",
    description: null,
    is_bookable: true,
  },
  {
    id: 3,
    service_name: "on-site-photos",
    description: null,
    is_bookable: true,
  },
  {
    id: 4,
    service_name: "identity-verification-services",
    description: null,
    is_bookable: true,
  },
]

const TIMEZONES = [
  "America/Vancouver",
  "America/Edmonton",
  "America/Regina",
  "America/Winnipeg",
  "America/Toronto",
  "America/Moncton",
  "America/Halifax",
  "America/St_Johns",
  "America/Whitehorse",
  "America/Yellowknife",
  "America/Iqaluit",
]

const REQUIRED = [
  "legal_name",
  "preferred_name",
  "phone",
  "email",
  "service_address",
] as const

const DETAIL_FIELDS = new Set<string>([
  ...REQUIRED,
  "city_id",
  "service_ids",
  "people",
  "company",
  "special_requests",
  "viewer_timezone",
  "start_utc",
])

const success = (status: string, data: unknown, http = 200): Answer => ({
  http,
  body: { status_code: "00", status, data },
})

const failure = (http: number, code: string, message: string): Answer => ({
  http,
  body: {
    status_code: code,
    status: "Error",
    error_msg: message,
    error: "",
    data: null,
  },
})

const invalid = (fields: Record<string, string>): Answer => ({
  http: 422,
  body: {
    status_code: "10",
    status: "ValidationError",
    error_msg: fields,
    error: fields,
    data: null,
  },
})

const closed = () =>
  failure(403, "INTAKE_CLOSED", "Online booking is closed right now.")

/** "2030-01-07T09:00:00-08:00" for a moment, as seen in a timezone. */
function zonedIso(date: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "longOffset",
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, value])
  )
  const offset = parts.timeZoneName.replace("GMT", "") || "+00:00"
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}${offset}`
}

const utcIso = (date: Date) => date.toISOString().replace(".000Z", "Z")

function serviceTime(day: string, time: string) {
  const guess = new Date(`${day}T${time}:00-08:00`)
  const offset = zonedIso(guess, ZONE).slice(-6)
  return new Date(`${day}T${time}:00${offset}`)
}

function toSlot(start: Date, viewerZone: string) {
  const end = new Date(start.getTime() + DURATION * 60_000)
  return {
    start_utc: utcIso(start),
    end_utc: utcIso(end),
    service_start: zonedIso(start, ZONE),
    service_end: zonedIso(end, ZONE),
    viewer_start: zonedIso(start, viewerZone),
    viewer_end: zonedIso(end, viewerZone),
  }
}

async function readBody(message: IncomingMessage) {
  const chunks: Buffer[] = []
  for await (const chunk of message) chunks.push(chunk as Buffer)
  return Buffer.concat(chunks).toString("utf8")
}

export function createFakeApi(): Server {
  const isClosed = process.env.FAKE_CLOSED === "1"
  const reviews = new Map<string, string>()
  const bookings = new Map<string, { sent: string; receipt: unknown }>()
  const takenStarts = new Set<string>()
  const changedOnce = new Set<string>()

  function openSlots(day: string, cityId: number, viewerZone: string) {
    const city = CITIES.find(({ id }) => id === cityId)
    const weekday = new Date(`${day}T00:00:00Z`).getUTCDay()
    if (!city?.weekdays.includes(weekday)) return []
    const now = Date.now()
    return START_TIMES.map((time) => serviceTime(day, time))
      .filter(
        (start) =>
          start.getTime() > now &&
          start.getTime() < now + OPEN_DAYS * DAY_MS &&
          !takenStarts.has(utcIso(start))
      )
      .map((start) => toSlot(start, viewerZone))
  }

  function availability(query: URLSearchParams): Answer {
    if (isClosed) return closed()
    const allowed = [
      "city_id",
      "service_ids",
      "people",
      "from",
      "to",
      "viewer_timezone",
    ]
    const errors: Record<string, string> = {}
    for (const key of query.keys()) {
      if (!allowed.includes(key)) errors[key] = "Unknown parameter."
    }
    const cityId = Number(query.get("city_id"))
    if (!CITIES.some(({ id }) => id === cityId)) {
      errors.city_id = "Choose a city we visit."
    }
    if (!/^\d+(,\d+)*$/.test(query.get("service_ids") ?? "")) {
      errors.service_ids = "Choose at least one service."
    }
    const people = Number(query.get("people"))
    if (!Number.isInteger(people) || people < 1 || people > 65_535) {
      errors.people = "Enter a positive whole number up to 65535."
    } else if (people > 20) {
      errors.people = "Enter 20 people or fewer."
    }
    const from = query.get("from") ?? ""
    const to = query.get("to") ?? ""
    const length = (Date.parse(to) - Date.parse(from)) / DAY_MS
    if (!(length >= 1 && length <= 42)) {
      errors.from = "Choose between 1 and 42 days."
    }
    const viewerZone = query.get("viewer_timezone") ?? ZONE
    if (!TIMEZONES.includes(viewerZone)) {
      errors.viewer_timezone = "Choose a timezone from the list."
    }
    if (Object.keys(errors).length > 0) return invalid(errors)

    const days = Array.from({ length }, (_, index) => {
      const day = new Date(Date.parse(from) + index * DAY_MS)
        .toISOString()
        .slice(0, 10)
      return { service_date: day, slots: openSlots(day, cityId, viewerZone) }
    })
    return success("Available times", {
      days,
      duration_minutes: DURATION,
      service_timezone: ZONE,
      viewer_timezone: viewerZone,
    })
  }

  function checkDetails(input: Details): Answer | Details {
    for (const key of Object.keys(input)) {
      if (!DETAIL_FIELDS.has(key)) {
        return failure(400, "35", `Unknown field ${key}.`)
      }
    }
    const details: Details = {}
    const errors: Record<string, string> = {}
    for (const [key, value] of Object.entries(input)) {
      const trimmed = typeof value === "string" ? value.trim() : value
      if (trimmed !== "") details[key] = trimmed
    }
    for (const key of REQUIRED) {
      if (!details[key]) errors[key] = "This field is required."
    }
    if (!CITIES.some(({ id }) => id === details.city_id)) {
      errors.city_id = "Choose a city we visit."
    }
    const ids = details.service_ids
    if (!Array.isArray(ids) || ids.length === 0) {
      errors.service_ids = "Choose at least one service."
    } else {
      details.service_ids = [...new Set(ids)].sort((a, b) => a - b)
    }
    if (!Number.isInteger(details.people)) {
      errors.people = "Enter a positive whole number up to 65535."
    }
    return Object.keys(errors).length > 0 ? invalid(errors) : details
  }

  const describe = (details: Details) => {
    const viewerZone = String(details.viewer_timezone ?? ZONE)
    return {
      duration_minutes: DURATION,
      service_timezone: ZONE,
      viewer_timezone: viewerZone,
      slot: toSlot(new Date(String(details.start_utc)), viewerZone),
    }
  }

  function isOpen(details: Details) {
    const start = new Date(String(details.start_utc))
    const day = zonedIso(start, ZONE).slice(0, 10)
    return openSlots(day, Number(details.city_id), ZONE).some(
      ({ start_utc }) => start_utc === details.start_utc
    )
  }

  const slotTaken = () =>
    failure(
      409,
      "SLOT_TAKEN",
      "That time is no longer available. Choose another time."
    )

  function review(input: Details): Answer {
    if (isClosed) return closed()
    const details = checkDetails(input)
    if ("http" in details) return details as Answer
    if (!isOpen(details)) return slotTaken()
    const key = randomBytes(32).toString("hex")
    reviews.set(key, JSON.stringify(details))
    const ids = details.service_ids as number[]
    return success("Review your visit. The time is not reserved yet.", {
      ...describe(details),
      city_name: CITIES.find(({ id }) => id === details.city_id)?.name,
      details,
      services: SERVICES.filter(({ id }) => ids.includes(id)).map(
        ({ id, service_name }) => ({ id, service_name })
      ),
      submission_key: key,
    })
  }

  function create(sent: string, input: Details): Answer | null {
    if (isClosed || input.legal_name === "Closed") return closed()
    if (input.legal_name === "Busy") {
      return failure(429, "429", "Too many requests.")
    }
    const { submission_key: key, ...rest } = input
    if (typeof key !== "string") {
      return invalid({ submission_key: "Review the visit first." })
    }
    const conflict = () =>
      failure(409, "SUBMISSION_KEY_CONFLICT", "Review the visit again.")
    const earlier = bookings.get(key)
    if (earlier) {
      return earlier.sent === sent
        ? success("Request received and pending.", earlier.receipt)
        : conflict()
    }
    if (reviews.get(key) !== JSON.stringify(rest)) return conflict()
    const start = String(rest.start_utc)
    if (rest.legal_name === "Taken") {
      takenStarts.add(start)
      return slotTaken()
    }
    if (rest.legal_name === "Changed" && !changedOnce.has(start)) {
      changedOnce.add(start)
      return failure(409, "REVIEW_CHANGED", "Something changed.")
    }
    if (!isOpen(rest)) return slotTaken()

    const code = randomBytes(4).toString("hex").toUpperCase()
    const receipt = {
      ...describe(rest),
      public_ref: `DZ-${code.slice(0, 4)}-${code.slice(4)}`,
      status: "pending",
    }
    bookings.set(key, { sent, receipt })
    takenStarts.add(start)
    if (rest.legal_name === "Timeout") return null
    return success("Request received and pending.", receipt, 201)
  }

  function enquire(input: Details): Answer {
    const rules = [
      ["customer_full_name", "CustomerFullName", 200],
      ["email", "Email", 150],
      ["service", "Service", 200],
      ["message", "Message", 10_000],
    ] as const
    const errors: Record<string, string> = {}
    for (const [field, key, limit] of rules) {
      const value = String(input[field] ?? "").trim()
      if (!value) errors[key] = "This field is required."
      if (Buffer.byteLength(value) > limit) errors[key] = "This is too long."
    }
    if (Object.keys(errors).length > 0) return invalid(errors)
    if (String(input.message).includes("fail")) {
      return failure(500, "40", "The enquiry could not be sent.")
    }
    return success("Success", { message: "Enquiry Sent Successfully" }, 201)
  }

  function answer(method: string, url: URL, sent: string): Answer | null {
    const route = `${method} ${url.pathname}`
    if (route === "GET /public/config") {
      return success("Public configuration", {
        about_visible: process.env.FAKE_ABOUT !== "hidden",
        business_address: "12 Sample Street",
        business_email: "hello@example.com",
        business_phone: "+1 604 555 0110",
        business_timezone: ZONE,
        cities: CITIES.map(({ id, name }) => ({ id, name })),
        online_booking: !isClosed,
        other_services_url: "https://example.com/services",
        services: SERVICES,
      })
    }
    if (route === "GET /public/timezones") {
      return success("Supported timezones", TIMEZONES)
    }
    if (route === "GET /public/availability") {
      return availability(url.searchParams)
    }
    if (method !== "POST") return failure(404, "15", "Not found.")

    let input: Details
    try {
      input = JSON.parse(sent) as Details
    } catch {
      return failure(400, "35", "Send valid JSON.")
    }
    if (url.pathname === "/public/bookings/review") return review(input)
    if (url.pathname === "/public/bookings") return create(sent, input)
    if (url.pathname === "/v2/submitCustomerEnquiry") return enquire(input)
    return failure(404, "15", "Not found.")
  }

  return createServer(async (message, response) => {
    response.setHeader("Access-Control-Allow-Origin", "*")
    response.setHeader("Access-Control-Allow-Headers", "content-type")
    if (message.method === "OPTIONS") {
      response.writeHead(204).end()
      return
    }
    const url = new URL(message.url ?? "/", "http://fake")
    const result = answer(message.method ?? "", url, await readBody(message))
    // No answer at all: the customer's request times out.
    if (!result) return
    response
      .writeHead(result.http, { "Content-Type": "application/json" })
      .end(JSON.stringify(result.body))
  })
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  createFakeApi().listen(4001, () => {
    console.log("Fake booking API on http://localhost:4001")
  })
}
