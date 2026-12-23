import { connection } from "next/server"

import { getDb } from "@/lib/mock-db"
import {
  isBlocked,
  openDays,
  slotKey,
  todayInLangley,
  type Blocked,
  type CityAvailability,
} from "@/lib/schedule"

/**
 * Booking status and open days as the admin left them. Read per request, so a
 * change on the admin page shows on the next page load. Safe to send to the
 * browser: it says which times are free, never who booked the others.
 */
export async function getLiveBooking() {
  await connection()
  const { settings, areas, requests } = await getDb()
  const today = todayInLangley()
  const blocked: Blocked = { from: settings.pausedFrom, to: settings.pausedTo }
  // One person does every visit, so a confirmed time is gone in all cities.
  const taken = new Set(
    requests
      .filter((item) => item.kind === "visit" && item.status === "confirmed")
      .map((item) => slotKey(item.fields.date, item.fields.time))
  )
  const cities: CityAvailability[] = areas.map((area) => ({
    ...area,
    days: openDays(today, area, { blocked, taken }),
  }))
  return {
    isOpen: settings.isOpen && !isBlocked(today, blocked),
    pausedMessage: settings.pausedMessage,
    cities,
  }
}

export type LiveBooking = Awaited<ReturnType<typeof getLiveBooking>>
