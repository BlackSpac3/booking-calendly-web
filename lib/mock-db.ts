import { promises as fs } from "node:fs"
import path from "node:path"

import { booking, serviceAreas, type ServiceArea } from "@/content"

/**
 * A stand-in for the real database and email service, kept in a JSON file so
 * the whole flow can be tried locally. Swap these functions for real ones
 * later; nothing else needs to change.
 */

export type RequestKind = "visit" | "urgent" | "message"
export type RequestStatus =
  "pending" | "confirmed" | "declined" | "completed" | "cancelled"

export type BookingRequest = {
  id: string
  kind: RequestKind
  status: RequestStatus
  createdAt: string
  fields: Record<string, string>
}

export type SentEmail = {
  id: string
  to: string
  subject: string
  body: string
  createdAt: string
}

export type Settings = {
  isOpen: boolean
  pausedMessage: string
  /** Optional dates, YYYY-MM-DD. Bookings close between them, inclusive. */
  pausedFrom: string
  pausedTo: string
}

type Db = {
  settings: Settings
  areas: ServiceArea[]
  requests: BookingRequest[]
  emails: SentEmail[]
}

const FILE = path.join(process.cwd(), ".mock-data", "db.json")

/** Who receives alerts. TODO(client): the real inbox. */
export const ALERT_INBOX = "doorzy-inbox@example.com"

const seed = (): Db => ({
  settings: {
    isOpen: booking.isOpen,
    pausedMessage: booking.pausedMessage,
    pausedFrom: "",
    pausedTo: "",
  },
  areas: serviceAreas.areas.map((area) => ({ ...area })),
  requests: [],
  emails: [],
})

async function read(): Promise<Db> {
  try {
    return { ...seed(), ...JSON.parse(await fs.readFile(FILE, "utf8")) }
  } catch {
    return seed()
  }
}

async function write(db: Db) {
  await fs.mkdir(path.dirname(FILE), { recursive: true })
  await fs.writeFile(FILE, JSON.stringify(db, null, 2))
}

const newId = () => crypto.randomUUID().slice(0, 8)

export async function getDb() {
  return read()
}

export async function resetDb() {
  await write(seed())
}

export async function saveSettings(settings: Settings) {
  const db = await read()
  await write({ ...db, settings })
}

export async function saveAreas(areas: ServiceArea[]) {
  const db = await read()
  await write({ ...db, areas })
}

export async function addRequest(
  kind: RequestKind,
  fields: Record<string, string>
) {
  const db = await read()
  const request: BookingRequest = {
    id: newId(),
    kind,
    status: "pending",
    createdAt: new Date().toISOString(),
    fields,
  }
  await write({ ...db, requests: [request, ...db.requests] })
  return request
}

export async function setRequestStatus(id: string, status: RequestStatus) {
  const db = await read()
  const request = db.requests.find((item) => item.id === id)
  if (!request) return
  request.status = status
  await write(db)
  return request
}

/** "Sends" an email by filing it in the outbox shown on the admin page. */
export async function sendEmail(
  to: string,
  message: { subject: string; body: string }
) {
  const db = await read()
  const email: SentEmail = {
    id: newId(),
    to,
    ...message,
    createdAt: new Date().toISOString(),
  }
  await write({ ...db, emails: [email, ...db.emails] })
}
