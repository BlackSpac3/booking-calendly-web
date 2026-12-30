import assert from "node:assert/strict"
import { createServer, type Server } from "node:http"
import type { AddressInfo } from "node:net"
import { after, before, test } from "node:test"

import { createFakeApi } from "../../scripts/fake-api.ts"
import { createAxiosTransport } from "./transport.ts"

const received: string[] = []
let fake: Server
let echo: Server

async function listen(server: Server) {
  await new Promise<void>((resolve) => server.listen(0, resolve))
}
const urlOf = (server: Server) =>
  `http://127.0.0.1:${(server.address() as AddressInfo).port}`

before(async () => {
  fake = createFakeApi()
  // Keeps the raw body, answers 503, and never answers /slow.
  echo = createServer(async (message, response) => {
    if (message.url === "/slow") return
    let body = ""
    for await (const chunk of message) body += chunk
    received.push(body)
    response.writeHead(503).end("not JSON")
  })
  await Promise.all([listen(fake), listen(echo)])
})

after(() => {
  for (const server of [fake, echo]) {
    server.closeAllConnections()
    server.close()
  }
})

test("returns the status and body, also for an error status", async () => {
  const send = createAxiosTransport(urlOf(fake))
  const config = await send({ method: "GET", url: "/public/config" })
  assert.equal(config.status, 200)
  assert.equal((config.body as { status_code: string }).status_code, "00")

  const missing = await send({
    method: "POST",
    url: "/public/bookings/review",
    data: {},
  })
  assert.equal(missing.status, 422)

  const broken = createAxiosTransport(urlOf(echo))
  const answer = await broken({ method: "GET", url: "/" })
  assert.deepEqual(answer, { status: 503, body: "not JSON" })
})

test("sends query fields as the guide writes them", async () => {
  const send = createAxiosTransport(urlOf(fake))
  const { status } = await send({
    method: "GET",
    url: "/public/availability",
    params: {
      city_id: 2,
      service_ids: "1,2",
      people: 2,
      from: "2030-01-07",
      to: "2030-01-09",
      viewer_timezone: undefined,
    },
  })
  assert.equal(status, 200)
})

test("rejects when offline, too slow or cancelled", async () => {
  await assert.rejects(
    createAxiosTransport("http://127.0.0.1:1")({ method: "GET", url: "/" })
  )
  await assert.rejects(
    createAxiosTransport(urlOf(echo), 50)({ method: "GET", url: "/slow" })
  )
  const controller = new AbortController()
  const pending = createAxiosTransport(urlOf(echo))({
    method: "GET",
    url: "/slow",
    signal: controller.signal,
  })
  controller.abort()
  await assert.rejects(pending)
})

test("rejects when the address isn't set", async () => {
  await assert.rejects(
    createAxiosTransport("")({ method: "GET", url: "/" }),
    /NEXT_PUBLIC_API_URL_STAGING is not set/
  )
})

test("sending the same input twice sends identical bytes", async () => {
  const send = createAxiosTransport(urlOf(echo))
  const data = { name: "Anne O'Neil", notes: "é\nline", ids: [1, 2] }
  received.length = 0
  await send({ method: "POST", url: "/", data })
  await send({ method: "POST", url: "/", data })
  assert.equal(received[0], JSON.stringify(data))
  assert.equal(received[1], received[0])
})

test("works with or without a slash at the end of the base", async () => {
  for (const base of [urlOf(fake), `${urlOf(fake)}/`]) {
    const { status } = await createAxiosTransport(base)({
      method: "GET",
      url: "/public/timezones",
    })
    assert.equal(status, 200)
  }
})
