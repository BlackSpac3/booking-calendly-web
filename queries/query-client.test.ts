import assert from "node:assert/strict"
import { after, test } from "node:test"

import { ApiError } from "../lib/api/api-error.ts"
import { defineMutation } from "../lib/api/route-types.ts"
import { setTransport } from "../lib/api/transport.ts"
import { createMutationOptions } from "./factories/mutation-options-factory.ts"
import { createQueryClient, shouldRetry } from "./query-client.ts"

const mutations = createMutationOptions(
  {
    create: defineMutation<{ name: string }, object>({
      request: (data) => ({ method: "POST", url: "/items", data }),
      invalidates: [["items"]],
    }),
  },
  ["items"]
)

after(() => setTransport(null))

test("a mutation refreshes only the keys it lists", async () => {
  setTransport(async () => ({
    status: 200,
    body: { status_code: "00", status: "ok", data: {} },
  }))
  const client = createQueryClient()
  client.setQueryData(["items", "list"], [])
  client.setQueryData(["other"], 1)
  await client
    .getMutationCache()
    .build(client, mutations.create())
    .execute({ name: "A" })
  assert.equal(client.getQueryState(["items", "list"])?.isInvalidated, true)
  assert.equal(client.getQueryState(["other"])?.isInvalidated, false)
  client.clear()
})

test("retries a lost connection twice, a 5xx once, and nothing else", () => {
  const tries = (error: unknown) =>
    [0, 1, 2].filter((count) => shouldRetry(count, error)).length
  assert.equal(tries(new ApiError("network")), 2)
  assert.equal(tries(new ApiError("server", { status: 503 })), 1)
  assert.equal(tries(new ApiError("rejected", { status: 429 })), 0)
  assert.equal(tries(new ApiError("validation", { status: 422 })), 0)
  assert.equal(tries(new ApiError("malformed", { status: 200 })), 0)
  assert.equal(tries(new Error("bug")), 0)
})

test("never retries a mutation", async () => {
  let count = 0
  setTransport(() => {
    count += 1
    return Promise.reject(new Error("offline"))
  })
  const client = createQueryClient()
  await assert.rejects(
    client
      .getMutationCache()
      .build(client, mutations.create())
      .execute({ name: "A" })
  )
  assert.equal(count, 1)
  client.clear()
})
