"use server"

import { revalidatePath } from "next/cache"

import { booking, emails, forms, routes } from "@/content"
import { isSpam, validate, type FormState } from "@/lib/forms"
import { getLiveBooking } from "@/lib/live-booking"
import { ALERT_INBOX, addRequest, sendEmail } from "@/lib/mock-db"
import { findArea, nextDates, todayInLangley } from "@/lib/schedule"

/** Every submitted value as text, without the spam trap. */
const toFields = (data: FormData) =>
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
  const area = findArea(String(data.get("city") ?? ""), live.areas)
  const date = String(data.get("date") ?? "")
  if (!area) errors.city = forms.errors.city
  else if (!date) errors.date = forms.errors.date
  else {
    // The day must still be open: the admin may have changed the schedule.
    const open = nextDates(todayInLangley(), area.weekdays, 60, live.blocked)
    if (!open.some((day) => day.toISOString().startsWith(date))) {
      errors.date = booking.dateError
    }
  }
  if (Object.keys(errors).length > 0) return { status: "error", errors }

  const fields = toFields(data)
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
