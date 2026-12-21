"use server"

import { revalidatePath } from "next/cache"

import { emails, routes } from "@/content"
import { isSpam, validate, type FormState } from "@/lib/forms"
import { ALERT_INBOX, addRequest, sendEmail } from "@/lib/mock-db"

/** Mock: saves the message and files an alert in the admin outbox. */
export async function sendMessage(
  _state: FormState,
  data: FormData
): Promise<FormState> {
  if (isSpam(data)) return { status: "sent" }
  const errors = validate(data, {
    firstName: ["required"],
    email: ["required", "email"],
    phone: ["phone"],
    message: ["required"],
  })
  if (Object.keys(errors).length > 0) return { status: "error", errors }

  const fields = Object.fromEntries(
    [...data.entries()]
      .filter(([key]) => key !== "website")
      .map(([key, value]) => [key, String(value).trim()])
  )
  await addRequest("message", fields)
  await sendEmail(ALERT_INBOX, emails.newRequestAlert("message", fields))
  revalidatePath(routes.admin)
  return { status: "sent" }
}
