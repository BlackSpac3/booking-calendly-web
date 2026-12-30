import assert from "node:assert/strict"
import { test } from "node:test"

import { ApiError } from "./api-error.ts"
import { nextMove, type NextMove } from "./next-move.ts"

const rejected = (status: number, statusCode?: string) =>
  new ApiError("rejected", { status, statusCode })

const cases: [string, ApiError, NextMove, NextMove, NextMove][] = [
  ["403", rejected(403, "INTAKE_CLOSED"), "closed", "closed", "closed"],
  [
    "422",
    new ApiError("validation", { status: 422 }),
    "fix-fields",
    "fix-fields",
    "fix-fields",
  ],
  ["429", rejected(429), "wait", "wait", "wait"],
  ["400", rejected(400), "call-us", "call-us", "call-us"],
  ["404", rejected(404), "call-us", "call-us", "call-us"],
  ["405", rejected(405), "call-us", "call-us", "call-us"],
  ["no answer", new ApiError("network"), "retry", "retry", "retry-same"],
  [
    "unreadable 200",
    new ApiError("malformed", { status: 200 }),
    "retry",
    "retry",
    "retry-same",
  ],
  ...[500, 502, 503].map(
    (status): [string, ApiError, NextMove, NextMove, NextMove] => [
      String(status),
      new ApiError("server", { status }),
      "retry",
      "retry",
      "retry-same",
    ]
  ),
]

for (const [name, error, search, review, submit] of cases) {
  test(`${name}: ${search}, ${review}, ${submit}`, () => {
    assert.equal(nextMove(error, "search"), search)
    assert.equal(nextMove(error, "review"), review)
    assert.equal(nextMove(error, "submit"), submit)
  })
}

test("409s depend on what changed", () => {
  for (const stage of ["review", "submit"] as const) {
    const move = (code: string) => nextMove(rejected(409, code), stage)
    assert.equal(move("SLOT_TAKEN"), "pick-time")
    assert.equal(move("SUBMISSION_KEY_CONFLICT"), "review-again")
    assert.equal(move("REVIEW_CHANGED"), "review-again")
  }
})

test("an error from our own code while sending is still an unknown outcome", () => {
  assert.equal(nextMove(new Error("bug"), "submit"), "retry-same")
})
