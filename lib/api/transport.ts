import axios from "axios"

import { env } from "../../config/env.ts"
import type { RouteRequest } from "./route-types.ts"

/**
 * Sends one request and returns whatever came back, including error statuses.
 * Rejects only when there was no answer. The only file that uses axios.
 */
export type Transport = (
  request: RouteRequest & { signal?: AbortSignal }
) => Promise<{ status: number; body: unknown }>

export function createAxiosTransport(
  baseUrl: string,
  timeoutMs = 15_000
): Transport {
  const api = axios.create({
    baseURL: baseUrl,
    timeout: timeoutMs,
    headers: { Accept: "application/json" },
    validateStatus: () => true,
  })
  return async (request) => {
    if (!baseUrl) throw new Error("NEXT_PUBLIC_API_URL_STAGING is not set")
    const { status, data } = await api.request<unknown>(request)
    return { status, body: data }
  }
}

let activeTransport: Transport | null = null

/** For tests. Pass `null` to go back to the real backend. */
export function setTransport(transport: Transport | null) {
  activeTransport = transport
}

export function getTransport(): Transport {
  activeTransport ??= createAxiosTransport(env.apiBaseUrl)
  return activeTransport
}
