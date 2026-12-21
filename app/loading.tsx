import { LogoMark } from "@/components/brand/logo"
import { pageStates } from "@/content"

/**
 * While a page streams in: the mark fades in after a beat (so quick loads
 * don't flash) and breathes. Little is fetched today; this matters once a
 * real backend replaces the mock store.
 */
export default function Loading() {
  return (
    <main
      role="status"
      className="flex min-h-[70svh] items-center justify-center px-5"
    >
      <LogoMark className="h-12 w-auto motion-safe:animate-print-pulse" />
      <span className="sr-only">{pageStates.loading.label}</span>
    </main>
  )
}
