import type {
  BookingInput,
  ReviewData,
  VisitDetails,
} from "./api/routes/bookings/booking-routes.types.ts"
import { toProblems, type Problem } from "./schemas/rules.ts"
import {
  visitDetailsSchema,
  type DetailsInput,
} from "./schemas/visit-details.schema.ts"

export type DetailsField = keyof DetailsInput

/** What was picked before the details: where, what, who and when. */
export type Selection = {
  cityId: number
  serviceIds: number[]
  people: number
  startUtc: string
  /** Blank for service time. */
  viewerTimezone: string
}

/** What to fix in the details form. */
export function detailProblems(
  input: DetailsInput
): Partial<Record<DetailsField, Problem>> {
  const { error } = visitDetailsSchema.safeParse(input)
  return error ? toProblems<DetailsField>(error) : {}
}

/** The review request. Throws if the details still have problems. */
export function toReviewInput(
  input: DetailsInput,
  selection: Selection
): VisitDetails {
  const details = visitDetailsSchema.parse(input)
  return {
    legal_name: details.legalName,
    preferred_name: details.preferredName,
    ...(details.company && { company: details.company }),
    phone: details.phone,
    email: details.email,
    city_id: selection.cityId,
    service_address: details.address,
    service_ids: selection.serviceIds.toSorted((a, b) => a - b),
    people: selection.people,
    ...(details.notes && { special_requests: details.notes }),
    ...(selection.viewerTimezone && {
      viewer_timezone: selection.viewerTimezone,
    }),
    start_utc: selection.startUtc,
  }
}

/** The details form filled in again, from details that were sent. */
export const toDetailsInput = (details: VisitDetails): DetailsInput => ({
  legalName: details.legal_name,
  preferredName: details.preferred_name,
  phone: details.phone,
  email: details.email,
  address: details.service_address,
  company: details.company ?? "",
  notes: details.special_requests ?? "",
})

/** The booking request: what the API cleaned up in the review, unchanged. */
export const toBookingInput = (review: ReviewData): BookingInput => ({
  ...review.details,
  submission_key: review.submission_key,
})

const ourFields: Record<string, DetailsField> = {
  legal_name: "legalName",
  preferred_name: "preferredName",
  company: "company",
  phone: "phone",
  email: "email",
  service_address: "address",
  special_requests: "notes",
}

/** The API's messages for fields on the details form, and any others. */
export function splitFieldErrors(fields: Record<string, string>) {
  const byField: Partial<Record<DetailsField, string>> = {}
  const other: string[] = []
  for (const [field, message] of Object.entries(fields)) {
    if (field in ourFields) byField[ourFields[field]] = message
    else other.push(message)
  }
  return { byField, other }
}
