import assert from "node:assert/strict"
import { test } from "node:test"

import type { Slot } from "./api/routes/bookings/booking-routes.types.ts"
import {
  formatSlot,
  isStillOpen,
  slotLabels,
  toAvailabilityParams,
  toPeople,
} from "./slots.ts"

const input = {
  cityId: 2,
  serviceIds: [2, 1],
  people: 2,
  month: "2030-01",
  today: "2030-01-07",
  viewerTimezone: "America/Toronto",
}

const slot = (start_utc: string, service_start: string, viewer_start = "") =>
  ({ start_utc, service_start, viewer_start }) as Slot

test("searches from today in the current month", () => {
  assert.deepEqual(toAvailabilityParams(input), {
    city_id: 2,
    service_ids: "1,2",
    people: 2,
    from: "2030-01-07",
    to: "2030-02-01",
    viewer_timezone: "America/Toronto",
  })
})

test("searches whole later months, and leaves out a timezone nobody chose", () => {
  assert.deepEqual(
    toAvailabilityParams({ ...input, month: "2030-02", viewerTimezone: "" }),
    {
      city_id: 2,
      service_ids: "1,2",
      people: 2,
      from: "2030-02-01",
      to: "2030-03-01",
    }
  )
})

test("still searches one day on the last day of a month", () => {
  const { from, to } = toAvailabilityParams({ ...input, today: "2030-01-31" })
  assert.deepEqual([from, to], ["2030-01-31", "2030-02-01"])
})

test("reads times from the text, not from the browser's timezone", () => {
  const slots = [slot("a", "2030-01-07T09:00:00-06:00")]
  assert.deepEqual(slotLabels(slots, "service"), { a: "9:00 a.m." })
})

test("adds the date when the viewer's day is a different one", () => {
  const slots = [
    slot("a", "2030-01-07T21:30:00-08:00", "2030-01-08T00:30:00-05:00"),
    slot("b", "2030-01-07T09:00:00-08:00", "2030-01-07T12:00:00-05:00"),
  ]
  assert.deepEqual(slotLabels(slots, "viewer"), {
    a: "Tue, Jan 8, 12:30 a.m.",
    b: "12:00 p.m.",
  })
})

test("tells apart the hour that happens twice when clocks go back", () => {
  const slots = [
    slot("a", "2030-11-03T01:00:00-04:00"),
    slot("b", "2030-11-03T01:00:00-05:00"),
    slot("c", "2030-11-03T02:00:00-05:00"),
  ]
  assert.deepEqual(slotLabels(slots, "service"), {
    a: "1:00 a.m. (UTC-04:00)",
    b: "1:00 a.m. (UTC-05:00)",
    c: "2:00 a.m.",
  })
})

test("describes one slot in full", () => {
  const one = slot(
    "a",
    "2030-01-07T21:30:00-08:00",
    "2030-01-08T00:30:00-05:00"
  )
  assert.equal(formatSlot(one, "service"), "Mon, Jan 7 at 9:30 p.m.")
  assert.equal(formatSlot(one, "viewer"), "Tue, Jan 8 at 12:30 a.m.")
})

test("reads the number of people, from 1 to 65535", () => {
  assert.equal(toPeople(" 3 "), 3)
  assert.equal(toPeople("65535"), 65_535)
  for (const text of ["", "0", "65536", "-1", "1.5", "1e3", "two"]) {
    assert.equal(toPeople(text), null, text)
  }
})

test("notices when the chosen time has gone from its month", () => {
  const chosen = slot("a", "2030-01-07T09:00:00-08:00")
  const day = (slots: Slot[]) => [{ service_date: "2030-01-07", slots }]
  assert.equal(isStillOpen(chosen, day([chosen]), "2030-01"), true)
  assert.equal(isStillOpen(chosen, day([]), "2030-01"), false)
  assert.equal(isStillOpen(chosen, [], "2030-01"), false)
  // Looking at another month says nothing about it.
  assert.equal(isStillOpen(chosen, [], "2030-02"), true)
})
