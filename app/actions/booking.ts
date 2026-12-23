"use server"

import { revalidatePath } from "next/cache"

import { booking, emails, routes } from "@/content"
import { isSpam, validate, type FormState } from "@/lib/forms"
import { getLiveBooking } from "@/lib/live-booking"
import { ALERT_INBOX, addRequest, sendEmail } from "@/lib/mock-db"
import { findArea, formatVisit } from "@/lib/schedule"

/** Every submitted value as text, without the spam trap. */
const toFields = (data: FormData): Record<string, string> =>
  Object.fromEntries(
    [...data.entries()]
      .filter(([key]) => key !== "website")
      .map(([key, value]) => [key, String(value).trim()])
  )

/**
 * Mock: saves to the local store and files the emails in the admin outbox.
 * TODO: swap `lib/mock-db` for a real database and email service.
 */
export async function requestVisit(
  _state: FormState,
  data: FormData
): Promise<FormState> {
  if (isSpam(data)) return { status: "sent" }
  const live = await getLiveBooking()
  if (!live.isOpen) {
    return { status: "error", errors: { form: booking.closedError } }
  }
  const errors = validate(data, {
    firstName: ["required"],
    lastName: ["required"],
    phone: ["required", "phone"],
    email: ["required", "email"],
  })
  const area = findArea(String(data.get("city") ?? ""), live.cities)
  const date = String(data.get("date") ?? "")
  const time = String(data.get("time") ?? "")
  // The time must still be free: someone else may have been confirmed for it,
  // or the admin may have changed the schedule.
  const day = area?.days.find((item) => item.date === date)
  if (!day?.times.includes(time)) {
    errors.time = booking.timeError
    errors.form = booking.timeError
  }
  if (Object.keys(errors).length > 0) return { status: "error", errors }

  const fields = toFields(data)
  fields.dateLabel = formatVisit(date, time)
  await addRequest("visit", fields)
  await sendEmail(fields.email, emails.visitReceived(fields))
  await sendEmail(
    ALERT_INBOX,
    emails.newRequestAlert("booking request", fields)
  )
  revalidatePath(routes.admin)
  return { status: "sent" }
}

export async function requestUrgent(
  _state: FormState,
  data: FormData
): Promise<FormState> {
  if (isSpam(data)) return { status: "sent" }
  const errors = validate(data, {
    firstName: ["required"],
    lastName: ["required"],
    phone: ["required", "phone"],
    email: ["required", "email"],
    city: ["required"],
    deadline: ["required"],
  })
  if (Object.keys(errors).length > 0) return { status: "error", errors }

  const fields = toFields(data)
  await addRequest("urgent", fields)
  await sendEmail(fields.email, emails.urgentReceived(fields))
  await sendEmail(ALERT_INBOX, emails.newRequestAlert("urgent request", fields))
  revalidatePath(routes.admin)
  return { status: "sent" }
}
