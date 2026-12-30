import assert from "node:assert/strict"
import { test } from "node:test"

import { checkHostEnv, resolveEnv } from "../config/env.ts"

const stagingUrl = "http://staging.test"
const liveUrl = "https://live.test"

test("live only when NEXT_PUBLIC_VERCEL_ENV is production", () => {
  assert.deepEqual(
    resolveEnv({ vercelEnv: "production", stagingUrl, liveUrl }),
    { name: "live", apiBaseUrl: liveUrl }
  )
  for (const vercelEnv of [undefined, "preview", "development"]) {
    assert.deepEqual(resolveEnv({ vercelEnv, stagingUrl, liveUrl }), {
      name: "staging",
      apiBaseUrl: stagingUrl,
    })
  }
})

test("a live build without the live address throws", () => {
  assert.throws(
    () => resolveEnv({ vercelEnv: "production", stagingUrl }),
    /NEXT_PUBLIC_API_URL_LIVE/
  )
})

test("a missing staging address gives an empty base", () => {
  assert.equal(resolveEnv({}).apiBaseUrl, "")
})

test("a Vercel build that can't tell live from preview throws", () => {
  assert.throws(
    () => checkHostEnv({ isVercel: true }),
    /NEXT_PUBLIC_VERCEL_ENV/
  )
  checkHostEnv({ isVercel: true, vercelEnv: "preview" })
  checkHostEnv({ isVercel: false })
})
