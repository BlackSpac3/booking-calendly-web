"use client"

import { useSyncExternalStore } from "react"

import { todayInLangley } from "@/lib/schedule"

const noSubscription = () => () => {}

/** Today's date, in the browser only, since it changes after the build. */
export function useToday() {
  return useSyncExternalStore(noSubscription, todayInLangley, () => null)
}
