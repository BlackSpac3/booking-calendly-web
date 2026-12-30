import { ApiError } from "./api-error.ts"
import type { ApiSuccessBody, RouteRequest } from "./route-types.ts"
import { getTransport } from "./transport.ts"

type Answer = { status: number; body: unknown }

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null

/** `error_msg` and `error` can each hold text or messages keyed by field. */
function toFieldErrors({ error_msg, error }: Record<string, unknown>) {
  const fields = [error_msg, error].find(isRecord) ?? {}
  return Object.fromEntries(
    Object.entries(fields).map(([field, message]) => [field, String(message)])
  )
}

function toApiError({ status, body }: Answer) {
  const envelope = isRecord(body) ? body : {}
  const kind =
    status >= 500 ? "server" : status === 422 ? "validation" : "rejected"
  return new ApiError(kind, {
    status,
    statusCode:
      typeof envelope.status_code === "string"
        ? envelope.status_code
        : undefined,
    errors: toFieldErrors(envelope),
  })
}

/** Sends a request and returns the success envelope, or throws an `ApiError`. */
export async function request<T>(
  route: RouteRequest,
  { signal }: { signal?: AbortSignal } = {}
): Promise<ApiSuccessBody<T>> {
  let answer: Answer
  try {
    answer = await getTransport()({ ...route, signal })
  } catch (cause) {
    // A cancelled request isn't a failure to report.
    if (signal?.aborted) throw cause
    // Leaves `cause` out: it holds what was sent, which mustn't reach a log.
    throw new ApiError("network")
  }

  const { status, body } = answer
  if (status < 200 || status >= 300) throw toApiError(answer)
  if (!isRecord(body) || body.status_code !== "00" || !("data" in body)) {
    throw new ApiError("malformed", { status })
  }
  return body as ApiSuccessBody<T>
}
