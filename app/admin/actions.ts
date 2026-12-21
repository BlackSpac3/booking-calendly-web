"use server"

import { revalidatePath } from "next/cache"

import { emails, type ServiceArea } from "@/content"
import {
  getDb,
  resetDb,
  saveAreas,
  saveSettings,
  sendEmail,
  setRequestStatus,
  type RequestStatus,
} from "@/lib/mock-db"

const refreshSite = () => revalidatePath("/", "layout")
const text = (data: FormData, key: string) => String(data.get(key) ?? "").trim()

export async function updateBooking(data: FormData) {
  const from = text(data, "pausedFrom")
  const to = text(data, "pausedTo")
  await saveSettings({
    isOpen: data.get("isOpen") === "on",
    pausedMessage: text(data, "pausedMessage"),
    pausedFrom: from,
    pausedTo: to && from && to < from ? from : to,
  })
  refreshSite()
}

export async function updateSchedule(data: FormData) {
  const { areas } = await getDb()
  const next: ServiceArea[] = areas.map((area, index) => ({
    ...area,
    weekdays: [0, 1, 2, 3, 4, 5, 6].filter(
      (day) => data.get(`${index}-day-${day}`) === "on"
    ),
    isFixed: data.get(`${index}-fixed`) === "on",
    start: text(data, `${index}-start`),
    end: text(data, `${index}-end`),
  }))
  await saveAreas(next)
  refreshSite()
}

export async function updateRequest(data: FormData) {
  const status = text(data, "status") as RequestStatus
  const request = await setRequestStatus(text(data, "id"), status)
  if (request?.kind === "visit" && request.fields.email) {
    if (status === "confirmed") {
      await sendEmail(
        request.fields.email,
        emails.visitConfirmed(request.fields)
      )
    } else if (status === "declined") {
      await sendEmail(
        request.fields.email,
        emails.visitDeclined(request.fields)
      )
    }
  }
  revalidatePath("/admin")
}

export async function resetDemo() {
  await resetDb()
  refreshSite()
}
