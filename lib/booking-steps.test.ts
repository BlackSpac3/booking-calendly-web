import assert from "node:assert/strict"
import { test } from "node:test"

import { firstStep, previousStep } from "./booking-steps.ts"

test("starts at the first unanswered step", () => {
  assert.equal(firstStep({ service: false, city: false }), "service")
  assert.equal(firstStep({ service: false, city: true }), "service")
  assert.equal(firstStep({ service: true, city: false }), "city")
  assert.equal(firstStep({ service: true, city: true }), "time")
})

test("goes back one step at a time", () => {
  assert.equal(previousStep("review"), "details")
  assert.equal(previousStep("details"), "time")
  assert.equal(previousStep("time"), "city")
  assert.equal(previousStep("city"), "service")
  assert.equal(previousStep("service"), undefined)
})
