import assert from "node:assert/strict"
import { test } from "node:test"

import type { ReviewData } from "./api/routes/bookings/booking-routes.types.ts"
import {
  detailProblems,
  splitFieldErrors,
  toBookingInput,
  toDetailsInput,
  toReviewInput,
} from "./visit-details.ts"

const input = {
  legalName: "Anne Marie Smith",
  preferredName: "Anne",
  company: "",
  phone: "+1 (604) 555-0101",
  email: "anne@example.com",
  address: "12 Sample Street, Surrey",
  notes: "",
}

const selection = {
  cityId: 2,
  serviceIds: [2, 1],
  people: 3,
  startUtc: "2030-01-07T17:00:00Z",
  viewerTimezone: "",
}

test("accepts good details, with company and notes left blank", () => {
  assert.deepEqual(detailProblems(input), {})
})

test("needs the names, phone, email and address", () => {
  const blank = Object.fromEntries(
    Object.keys(input).map((field) => [field, "  "])
  ) as typeof input
  assert.deepEqual(detailProblems(blank), {
    legalName: "required",
    preferredName: "required",
    phone: "required",
    email: "required",
    address: "required",
  })
})

test("checks phone numbers", () => {
  const problem = (phone: string) => detailProblems({ ...input, phone }).phone
  assert.equal(problem("555-0101"), undefined)
  for (const phone of [
    "555010",
    "1234567890123456",
    "555-0101 ext 4",
    `604${" ".repeat(35)}5550101`,
  ]) {
    assert.equal(problem(phone), "phone", phone)
  }
})

test("keeps to the API's lengths", () => {
  const limits = {
    legalName: 200,
    preferredName: 150,
    company: 255,
    address: 512,
  }
  for (const [field, limit] of Object.entries(limits)) {
    const filled = (length: number) =>
      detailProblems({ ...input, [field]: "é".repeat(length) })
    assert.deepEqual(filled(limit), {}, field)
    assert.deepEqual(filled(limit + 1), { [field]: "tooLong" })
  }
  const notes = (length: number) =>
    detailProblems({ ...input, notes: "a".repeat(length) }).notes
  assert.equal(notes(65_535), undefined)
  assert.equal(notes(65_536), "tooLong")
  assert.equal(
    detailProblems({ ...input, notes: "é".repeat(32_768) }).notes,
    "tooLong"
  )
})

test("checks emails", () => {
  const problem = (email: string) => detailProblems({ ...input, email }).email
  assert.equal(problem("Anne <a@b.co>"), "email")
  assert.equal(problem(`${"a".repeat(242)}@example.com`), undefined)
  assert.equal(problem(`${"a".repeat(243)}@example.com`), "email")
})

test("sends trimmed details and leaves out blank ones", () => {
  assert.deepEqual(
    toReviewInput(
      { ...input, legalName: " Anne\tMarie Smith ", notes: " \n " },
      selection
    ),
    {
      legal_name: "Anne Marie Smith",
      preferred_name: "Anne",
      phone: "+1 (604) 555-0101",
      email: "anne@example.com",
      city_id: 2,
      service_address: "12 Sample Street, Surrey",
      service_ids: [1, 2],
      people: 3,
      start_utc: "2030-01-07T17:00:00Z",
    }
  )
})

test("sends the optional details that are filled in", () => {
  const sent = toReviewInput(
    { ...input, company: "Acme", notes: " Line one\nLine\0 two " },
    { ...selection, viewerTimezone: "America/Toronto" }
  )
  assert.equal(sent.company, "Acme")
  assert.equal(sent.special_requests, "Line one\nLine two")
  assert.equal(sent.viewer_timezone, "America/Toronto")
})

test("books exactly what was reviewed", () => {
  const details = toReviewInput(input, selection)
  const review = { details, submission_key: "key", slot: {} } as ReviewData
  assert.deepEqual(toBookingInput(review), {
    ...details,
    submission_key: "key",
  })
})

test("puts the API's messages beside our fields, and keeps the rest", () => {
  assert.deepEqual(
    splitFieldErrors({
      legal_name: "a",
      preferred_name: "b",
      service_address: "c",
      special_requests: "d",
      start_utc: "e",
    }),
    {
      byField: { legalName: "a", preferredName: "b", address: "c", notes: "d" },
      other: ["e"],
    }
  )
})

test("fills the form again from details that were sent", () => {
  const full = { ...input, company: "Acme", notes: "Side door" }
  assert.deepEqual(toDetailsInput(toReviewInput(full, selection)), full)
  assert.deepEqual(toDetailsInput(toReviewInput(input, selection)), input)
})
