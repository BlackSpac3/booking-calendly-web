import { getLiveBooking } from "@/lib/live-booking"

/** What the booking modal needs each time it opens: status, cities and free times. */
export async function GET() {
  return Response.json(await getLiveBooking(), {
    headers: { "Cache-Control": "no-store" },
  })
}
