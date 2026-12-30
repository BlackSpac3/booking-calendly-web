import assert from "node:assert/strict"
import { after, test } from "node:test"
import { inspect } from "node:util"

import { getFieldErrors, isApiError } from "./api-error.ts"
import { request } from "./client.ts"
import { setTransport } from "./transport.ts"

const route = { method: "GET", url: "/x" } as const
const answer = (status: number, body: unknown) =>
  setTransport(async () => ({ status, body }))
const failed = async () => {
  try {
    await request(route)
  } catch (error) {
    return error
  }
  assert.fail("expected the request to fail")
}

after(() => setTransport(null))

test("returns the envelope on 200 and 201", async () => {
  const body = { status_code: "00", status: "Success", data: { id: 1 } }
  for (const status of [200, 201]) {
    answer(status, body)
    assert.deepEqual(await request(route), body)
  }
})

test("no answer is a network error", async () => {
  setTransport(() => Promise.reject(new Error("offline")))
  const error = await failed()
  assert.ok(isApiError(error, "network"))
  assert.equal(error.status, undefined)
})

test("422 is a validation error with its fields", async () => {
  const people = "Enter a positive whole number up to 65535."
  answer(422, { status_code: "10", error_msg: { people }, data: null })
  let error = await failed()
  assert.ok(isApiError(error, "validation"))
  assert.deepEqual(getFieldErrors(error), { people })

  answer(422, { status_code: "10", error_msg: "Bad", error: { people } })
  error = await failed()
  assert.deepEqual(getFieldErrors(error), { people })

  answer(422, { status_code: "10", error_msg: "Bad", error: "" })
  error = await failed()
  assert.deepEqual(getFieldErrors(error), {})
})

test("409 is rejected and 503 is server, with status and statusCode", async () => {
  answer(409, { status_code: "SLOT_TAKEN", error_msg: "Taken", data: null })
  let error = await failed()
  assert.ok(isApiError(error, "rejected"))
  assert.equal(error.status, 409)
  assert.equal(error.statusCode, "SLOT_TAKEN")

  answer(503, "<html>")
  error = await failed()
  assert.ok(isApiError(error, "server"))
  assert.equal(error.status, 503)
  assert.equal(error.statusCode, undefined)
})

test("a success without status 00 and data is malformed", async () => {
  for (const body of ["<html>", null, { status_code: "00" }, { data: 1 }]) {
    answer(200, body)
    assert.ok(isApiError(await failed(), "malformed"))
  }
})

test("a cancelled request rethrows, not as an ApiError", async () => {
  const cause = new Error("canceled")
  setTransport(() => Promise.reject(cause))
  await assert.rejects(
    request(route, { signal: AbortSignal.abort() }),
    (error) => error === cause
  )
})

test("a lost connection's error carries nothing that was sent", async () => {
  setTransport(() =>
    Promise.reject(
      Object.assign(new Error("lost"), { config: { data: "secret-key" } })
    )
  )
  await assert.rejects(
    request({ method: "POST", url: "/public/bookings" }),
    (error) => !inspect(error, { depth: 9 }).includes("secret-key")
  )
})
