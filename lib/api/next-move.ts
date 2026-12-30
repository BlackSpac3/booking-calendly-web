import { isApiError } from "./api-error.ts"

/**
 * - `fix-fields`: show the API's messages beside the fields
 * - `pick-time`: the time has gone
 * - `review-again`: something changed since the review
 * - `closed`: online booking is paused
 * - `wait`: too many tries. The same request can go again in a minute
 * - `retry`: nothing happened, so trying again is safe
 * - `retry-same`: it may have worked. Only the identical request is safe
 * - `call-us`: trying again won't help
 */
export type NextMove =
  | "fix-fields"
  | "pick-time"
  | "review-again"
  | "closed"
  | "wait"
  | "retry"
  | "retry-same"
  | "call-us"

/** What to do after a booking request fails (section 07 of the API guide). */
export function nextMove(
  error: unknown,
  stage: "search" | "review" | "submit"
): NextMove {
  if (isApiError(error, "validation")) return "fix-fields"
  if (isApiError(error, "rejected")) {
    if (error.status === 403) return "closed"
    if (error.status === 429) return "wait"
    if (error.status === 409) {
      return error.statusCode === "SLOT_TAKEN" ? "pick-time" : "review-again"
    }
    return "call-us"
  }
  // No clear answer. A booking may have been saved all the same.
  return stage === "submit" ? "retry-same" : "retry"
}
