import assert from "node:assert/strict"
import { test } from "node:test"

import { ApiError } from "./api/api-error.ts"
import { readSend } from "./booking-send.ts"

const network = new ApiError("network")
const rejected = (status: number, statusCode?: string) =>
  new ApiError("rejected", { status, statusCode })

test("nothing to say before a send fails", () => {
  assert.deepEqual(readSend(null, false), { isUnsure: false, advice: [] })
})

test("no clear answer: send the same request again", () => {
  for (const error of [
    network,
    new ApiError("server", { status: 503 }),
    new ApiError("malformed", { status: 200 }),
  ]) {
    assert.deepEqual(readSend(error, false), {
      isUnsure: true,
      advice: ["send-again"],
    })
  }
  // Still so while the second try is on its way.
  assert.deepEqual(readSend(null, true).advice, ["send-again"])
})

test("too many tries: wait, and remember an unsure first send", () => {
  assert.deepEqual(readSend(rejected(429), false), {
    isUnsure: false,
    advice: ["wait"],
  })
  assert.deepEqual(readSend(rejected(429), true), {
    isUnsure: true,
    advice: ["wait", "send-again"],
  })
})

const refusals = [
  rejected(403, "INTAKE_CLOSED"),
  rejected(409, "SLOT_TAKEN"),
  rejected(409, "REVIEW_CHANGED"),
  rejected(400),
  rejected(404),
  new ApiError("validation", { status: 422 }),
]

test("a refused first send isn't booked, so the flow can move on", () => {
  for (const error of refusals) {
    assert.deepEqual(readSend(error, false), { isUnsure: false, advice: [] })
  }
})

test("a refusal after an unsure send doesn't mean the first wasn't booked", () => {
  for (const error of refusals) {
    assert.deepEqual(readSend(error, true), {
      isUnsure: true,
      advice: ["call"],
    })
  }
})
