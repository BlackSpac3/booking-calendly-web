import assert from "node:assert/strict"
import { after, beforeEach, test } from "node:test"

import { QueryClient } from "@tanstack/react-query"

import { defineMutation, defineQuery } from "../lib/api/route-types.ts"
import { setTransport, type Transport } from "../lib/api/transport.ts"
import { bookingQueries } from "./bookings/booking-options.ts"
import { createMutationOptions } from "./factories/mutation-options-factory.ts"
import { createQueryOptions } from "./factories/query-options-factory.ts"
import { siteQueries } from "./site/site-options.ts"

const sent: Parameters<Transport>[0][] = []
const answer = (data: unknown) =>
  setTransport(async (route) => {
    sent.push(route)
    return { status: 200, body: { status_code: "00", status: "ok", data } }
  })

const queries = createQueryOptions(
  {
    list: defineQuery<void, { items: number[] }>({
      request: () => ({ method: "GET", url: "/items" }),
    }),
    name: defineQuery<{ id: number }, { item: { name: string } }, string>({
      request: ({ id }) => ({ method: "GET", url: `/items/${id}` }),
      transformResponse: ({ data }) => data.item.name,
    }),
  },
  ["items"]
)

beforeEach(() => {
  sent.length = 0
})
after(() => setTransport(null))

test("query keys are base key, route name, then params", () => {
  const params = {
    city_id: 2,
    service_ids: "1,2",
    people: 2,
    from: "2030-01-07",
    to: "2030-02-01",
  }
  assert.deepEqual(bookingQueries.availability(params).queryKey, [
    "bookings",
    "availability",
    params,
  ])
  assert.deepEqual(siteQueries.config().queryKey, ["site", "config"])
})

test("a query returns data, or transformResponse's result", async () => {
  const client = new QueryClient()
  answer({ items: [1, 2] })
  assert.deepEqual(await client.fetchQuery(queries.list()), { items: [1, 2] })
  answer({ item: { name: "Seven" } })
  assert.equal(await client.fetchQuery(queries.name({ id: 7 })), "Seven")
  assert.equal(sent[1].url, "/items/7")
  client.clear()
})

test("a query passes its cancel signal to the transport", async () => {
  const client = new QueryClient()
  let signal: AbortSignal | undefined
  setTransport((route) => {
    signal = route.signal
    return new Promise(() => {})
  })
  const pending = client.fetchQuery(queries.list()).catch(() => {})
  await new Promise((resolve) => setTimeout(resolve))
  await client.cancelQueries()
  await pending
  assert.equal(signal?.aborted, true)
  client.clear()
})

test("a mutation sends its input and returns data", async () => {
  const mutations = createMutationOptions(
    {
      create: defineMutation<{ name: string }, { id: number }>({
        request: (data) => ({ method: "POST", url: "/items", data }),
      }),
    },
    ["items"]
  )
  answer({ id: 3 })
  const client = new QueryClient()
  const result = await client
    .getMutationCache()
    .build(client, mutations.create())
    .execute({ name: "A" })
  assert.deepEqual(result, { id: 3 })
  assert.deepEqual(sent[0].data, { name: "A" })
  client.clear()
})
