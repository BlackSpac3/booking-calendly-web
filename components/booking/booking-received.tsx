import { IconCircleCheck } from "@tabler/icons-react"

import { Received, type ModalParts } from "@/components/booking/panel-parts"
import { booking, bookingModal as copy } from "@/content"
import type { Receipt } from "@/lib/api/routes/bookings/booking-routes.types"
import { visitTimes } from "@/lib/visit-times"

/** The last screen: the time is held, and how to refer to it. */
export function BookingReceived({
  parts,
  receipt,
  onClose,
}: {
  parts: ModalParts
  receipt: Receipt
  onClose: () => void
}) {
  const { visit, viewer } = visitTimes(receipt)
  return (
    <Received parts={parts} {...booking.received} onClose={onClose}>
      <div className="flex items-start gap-3 rounded-2xl bg-tint px-4 py-3.5 ring-1 ring-tint-border">
        <IconCircleCheck
          aria-hidden
          className="mt-0.5 size-5 shrink-0 text-brand"
        />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="font-medium">{visit}</p>
          {viewer && (
            <p className="text-sm text-muted-foreground">
              {copy.review.lines.viewerTime}: {viewer}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {copy.reference}:{" "}
            <span className="font-medium break-all text-foreground select-all">
              {receipt.public_ref}
            </span>
          </p>
        </div>
      </div>
    </Received>
  )
}
