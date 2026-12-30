/**
 * - `network`: no answer from the server
 * - `validation`: 422, with messages keyed by the API's field names
 * - `rejected`: any other 4xx
 * - `server`: 5xx
 * - `malformed`: a success we can't read, so the outcome is unknown
 */
export type ApiErrorKind =
  "network" | "validation" | "rejected" | "server" | "malformed"

type ApiErrorDetails = {
  status?: number
  statusCode?: string
  errors?: Record<string, string>
  cause?: unknown
}

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status?: number
  /** The API's own `status_code`, such as "SLOT_TAKEN". */
  readonly statusCode?: string
  readonly errors: Record<string, string>

  constructor(
    kind: ApiErrorKind,
    { status, statusCode, errors = {}, cause }: ApiErrorDetails = {}
  ) {
    super(`API error: ${kind}${status ? ` (${status})` : ""}`, { cause })
    this.name = "ApiError"
    this.kind = kind
    this.status = status
    this.statusCode = statusCode
    this.errors = errors
  }
}

export function isApiError(
  error: unknown,
  kind?: ApiErrorKind
): error is ApiError {
  return error instanceof ApiError && (!kind || error.kind === kind)
}

/** Messages keyed by the API's field names. Empty for any other failure. */
export function getFieldErrors(error: unknown): Record<string, string> {
  return isApiError(error, "validation") ? error.errors : {}
}
