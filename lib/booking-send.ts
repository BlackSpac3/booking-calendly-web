import { nextMove } from "./api/next-move.ts"

/** What to tell the customer while a send's outcome isn't settled. */
export type SendAdvice = "wait" | "send-again" | "call"

/**
 * Reads the last try at sending a booking. With no advice, a failure is
 * settled: nothing is booked and the flow can move on.
 *
 * Once a try gets no clear answer it may be booked, and a later refusal
 * doesn't prove otherwise. Only a receipt or the customer ends that.
 */
export function readSend(
  error: unknown,
  wasUnsure: boolean
): { isUnsure: boolean; advice: SendAdvice[] } {
  const move = error ? nextMove(error, "submit") : null
  const isUnsure = wasUnsure || move === "retry-same"
  if (isUnsure && move && move !== "retry-same" && move !== "wait") {
    return { isUnsure, advice: ["call"] }
  }
  const advice: SendAdvice[] = []
  if (move === "wait") advice.push("wait")
  if (isUnsure) advice.push("send-again")
  return { isUnsure, advice }
}
