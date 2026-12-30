"use client"

import { IconCalendarOff } from "@tabler/icons-react"

import { booking } from "@/content"
import { useSiteDetails } from "@/hooks/use-site-details"
import { cn } from "@/lib/utils"

/** Says online booking is paused. Shows nothing while it's on. */
export function PausedNotice({ className }: { className?: string }) {
  if (!useSiteDetails().isPaused) return null
  return (
    <p
      role="status"
      className={cn(
        "flex items-center gap-2.5 rounded-3xl border bg-secondary px-4 py-2 text-left text-sm text-pretty",
        className
      )}
    >
      <IconCalendarOff aria-hidden className="size-4 shrink-0 text-brand" />
      {booking.pausedMessage}
    </p>
  )
}
