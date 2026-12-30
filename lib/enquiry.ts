import type { z } from "zod"

import { isApiError } from "./api/api-error.ts"
import type { Enquiry } from "./api/routes/enquiries/enquiry-routes.types.ts"
import { enquirySchema } from "./schemas/enquiry.schema.ts"
import { toProblems, type Problem } from "./schemas/rules.ts"

export type EnquiryInput = {
  firstName: string
  lastName: string
  email: string
  service: string
  message: string
  /** Answers the API has no field for. They go under the message. */
  extras: [label: string, value: string][]
}

export function toEnquiry(input: EnquiryInput): Enquiry {
  const extras = input.extras
    .map(([label, value]) => [label, value.trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
  return {
    customer_full_name:
      `${input.firstName.trim()} ${input.lastName.trim()}`.trim(),
    email: input.email.trim(),
    service: input.service.trim(),
    message: [input.message.trim(), extras.join("\n")]
      .filter(Boolean)
      .join("\n\n"),
  }
}

const ourFields = {
  customer_full_name: "firstName",
  email: "email",
  service: "topic",
  message: "message",
} as const

/** What the API would refuse, by our own field names. */
export function enquiryProblems(enquiry: Enquiry): Record<string, Problem> {
  const { error } = enquirySchema.safeParse(enquiry)
  const problems = error ? toProblems<keyof Enquiry>(error) : {}
  return Object.fromEntries(
    Object.entries(problems).map(([field, problem]) => [
      ourFields[field as keyof Enquiry],
      problem,
    ])
  )
}

/**
 * The API's messages by our own field names, and any that no field on the form
 * can show. The message field is on every form.
 */
export function toOurFields(fields: Record<string, string>, shown: string[]) {
  const names: Record<string, string> = {
    CustomerFullName: ourFields.customer_full_name,
    Email: ourFields.email,
    Service: ourFields.service,
    Message: ourFields.message,
  }
  const byField: Record<string, string> = {}
  const other: string[] = []
  for (const [field, message] of Object.entries(fields)) {
    const name = names[field]
    if (name === ourFields.message || shown.includes(name)) {
      byField[name] = message
    } else other.push(message)
  }
  return { byField, other }
}

/** Checks a filled-in form. Gives the enquiry to send, or what to fix. */
export function checkEnquiry<TValues>(
  schema: z.ZodType<TValues>,
  values: Record<string, string>,
  toInput: (values: TValues) => EnquiryInput
): { enquiry: Enquiry } | { problems: Record<string, Problem> } {
  const { data, error } = schema.safeParse(values)
  if (error) return { problems: toProblems(error) as Record<string, Problem> }
  const enquiry = toEnquiry(toInput(data))
  const problems = enquiryProblems(enquiry)
  return Object.keys(problems).length > 0 ? { problems } : { enquiry }
}

/** The message above the form after a failed send, as a key of `forms.errors`. */
export function enquiryNotice(error: unknown): "summary" | "busy" | "unsure" {
  if (isApiError(error, "validation")) return "summary"
  return isApiError(error) && error.status === 429 ? "busy" : "unsure"
}
