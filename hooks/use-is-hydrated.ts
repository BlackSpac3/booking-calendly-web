import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/**
 * False on the server and while React takes over the server's HTML, so the
 * first render can match it. True from then on.
 */
export const useIsHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
