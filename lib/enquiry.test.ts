import assert from "node:assert/strict"
import { test } from "node:test"

import { ApiError } from "./api/api-error.ts"
import {
  checkEnquiry,
  enquiryNotice,
  enquiryProblems,
  toEnquiry,
  toOurFields,
} from "./enquiry.ts"
import {
  contactFormSchema,
  urgentFormSchema,
} from "./schemas/enquiry.schema.ts"

const input = {
  firstName: " Anne ",
  lastName: "Smith",
  email: " anne@example.com ",
  service: "Fingerprinting",
  message: " Hi ",
  extras: [] as [string, string][],
}

const contact = {
  firstName: "Anne",
  lastName: "",
  email: "anne@example.com",
  phone: "",
  topic: "general",
  city: "",
  message: "Hi",
}

const urgent = {
  firstName: "Anne",
  lastName: "Smith",
  email: "anne@example.com",
  phone: "604 555 0101",
  city: "Surrey",
  deadline: "Friday",
  need: "",
}

test("joins the names and puts phone and city under the message", () => {
  assert.deepEqual(
    toEnquiry({
      ...input,
      extras: [
        ["Phone", " 604 555 0101 "],
        ["City", " "],
      ],
    }),
    {
      customer_full_name: "Anne Smith",
      email: "anne@example.com",
      service: "Fingerprinting",
      message: "Hi\n\nPhone: 604 555 0101",
    }
  )
  assert.equal(toEnquiry({ ...input, lastName: "" }).customer_full_name, "Anne")
  assert.equal(toEnquiry(input).message, "Hi")
})

test("counts limits in bytes, not characters", () => {
  const problems = (changes: Partial<typeof input>) =>
    enquiryProblems(toEnquiry({ ...input, ...changes }))
  assert.deepEqual(problems({}), {})
  assert.deepEqual(problems({ firstName: "é".repeat(100), lastName: "" }), {})
  assert.deepEqual(problems({ firstName: "é".repeat(101), lastName: "" }), {
    firstName: "tooLong",
  })
  assert.deepEqual(problems({ message: "é".repeat(5000) }), {})
  assert.deepEqual(
    problems({ message: "é".repeat(5000), extras: [["Phone", "1"]] }),
    { message: "tooLong" }
  )
})

test("checks the email and its length", () => {
  const problem = (email: string) =>
    enquiryProblems(toEnquiry({ ...input, email })).email
  assert.equal(problem(""), "required")
  assert.equal(problem("anne"), "email")
  assert.equal(problem("Anne <a@b.co>"), "email")
  assert.equal(problem(`${"a".repeat(138)}@example.com`), undefined)
  assert.equal(problem(`${"a".repeat(139)}@example.com`), "email")
})

test("puts the API's messages beside fields on the form, and keeps the rest", () => {
  const fields = {
    CustomerFullName: "a",
    Email: "b",
    Service: "c",
    Message: "d",
    Other: "e",
  }
  assert.deepEqual(toOurFields(fields, ["firstName", "email", "topic"]), {
    byField: { firstName: "a", email: "b", topic: "c", message: "d" },
    other: ["e"],
  })
  // The urgent form has no topic to put a message beside.
  assert.deepEqual(toOurFields({ Service: "c" }, ["firstName", "email"]), {
    byField: {},
    other: ["c"],
  })
})

test("says what's missing on each form before building an enquiry", () => {
  const toInput = () => input
  const blank = (values: Record<string, string>) =>
    Object.fromEntries(Object.keys(values).map((key) => [key, " "]))
  assert.deepEqual(checkEnquiry(contactFormSchema, blank(contact), toInput), {
    problems: { firstName: "required", email: "required", message: "required" },
  })
  assert.deepEqual(checkEnquiry(urgentFormSchema, blank(urgent), toInput), {
    problems: {
      firstName: "required",
      lastName: "required",
      email: "required",
      phone: "required",
      city: "required",
      deadline: "required",
    },
  })
})

test("a phone number is optional on the contact form, but must be one", () => {
  const phone = (value: string) =>
    checkEnquiry(contactFormSchema, { ...contact, phone: value }, () => input)
  assert.ok("enquiry" in phone(""))
  assert.ok("enquiry" in phone("+1 (604) 555-0101"))
  assert.deepEqual(phone("call me"), { problems: { phone: "phone" } })
})

test("passes the checked values on, and checks the finished enquiry too", () => {
  const result = checkEnquiry(urgentFormSchema, urgent, (values) => ({
    ...input,
    extras: [["Needed by", values.deadline]],
  }))
  assert.ok("enquiry" in result)
  assert.equal(result.enquiry.message, "Hi\n\nNeeded by: Friday")

  const long = { ...input, message: "a".repeat(10_001) }
  assert.deepEqual(
    checkEnquiry(urgentFormSchema, urgent, () => long),
    {
      problems: { message: "tooLong" },
    }
  )
})

test("picks the message above the form for each failure", () => {
  assert.equal(
    enquiryNotice(new ApiError("validation", { status: 422 })),
    "summary"
  )
  assert.equal(enquiryNotice(new ApiError("rejected", { status: 429 })), "busy")
  assert.equal(enquiryNotice(new ApiError("server", { status: 500 })), "unsure")
  assert.equal(enquiryNotice(new ApiError("network")), "unsure")
})
