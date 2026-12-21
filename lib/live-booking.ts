import { connection } from "next/server"

import { getDb } from "@/lib/mock-db"
import { isBlocked, todayInLangley, type Blocked } from "@/lib/schedule"

/**
 * Booking status and schedule as the admin left them. Read per request, so a
 * change on the admin page shows on the next page load.
 */
export async function getLiveBooking() {
  await connection()
  const { settings, areas } = await getDb()
  const blocked: Blocked = { from: settings.pausedFrom, to: settings.pausedTo }
  const isOpen = settings.isOpen && !isBlocked(todayInLangley(), blocked)
  return { isOpen, pausedMessage: settings.pausedMessage, areas, blocked }
}

export type LiveBooking = Awaited<ReturnType<typeof getLiveBooking>>
