import assert from "node:assert/strict"
import { test } from "node:test"

import {
  addDays,
  addMonths,
  formatDate,
  formatDuration,
  formatFullDate,
  formatMonth,
  formatTime,
  formatVisit,
  isRealDate,
  monthDays,
  todayIn,
  zoneLabel,
} from "./dates.ts"

test("knows today in another timezone", () => {
  const now = new Date("2030-01-08T05:00:00Z")
  assert.equal(todayIn("America/Vancouver", now), "2030-01-07")
  assert.equal(todayIn("America/Toronto", now), "2030-01-08")
})

test("names a timezone by its city", () => {
  assert.equal(zoneLabel("America/St_Johns"), "St Johns time")
  assert.equal(zoneLabel("America/Vancouver"), "Vancouver time")
})

test("formats days, times and months", () => {
  assert.equal(formatDate("2030-01-07"), "Mon, Jan 7")
  assert.equal(formatFullDate("2030-01-07"), "Monday, January 7")
  assert.equal(formatTime("09:30"), "9:30 a.m.")
  assert.equal(formatVisit("2030-01-07", "13:00"), "Mon, Jan 7 at 1:00 p.m.")
  assert.equal(formatMonth("2030-01"), "January 2030")
})

test("moves by days and months across year ends", () => {
  assert.equal(addDays("2029-12-31", 1), "2030-01-01")
  assert.equal(addDays("2030-01-01", 90), "2030-04-01")
  assert.equal(addMonths("2029-12", 1), "2030-01")
  assert.equal(addMonths("2030-01", -1), "2029-12")
})

test("lists a month's days and where its first one falls", () => {
  const { offset, days } = monthDays("2030-02")
  assert.equal(offset, 5)
  assert.equal(days.length, 28)
  assert.equal(days[0], "2030-02-01")
})

test("says how long a visit takes", () => {
  assert.equal(formatDuration(1), "1 minute")
  assert.equal(formatDuration(45), "45 minutes")
  assert.equal(formatDuration(60), "1 hour")
  assert.equal(formatDuration(150), "2 hours 30 minutes")
})

test("spots dates that don't exist", () => {
  assert.equal(isRealDate("2028-02-29"), true)
  for (const date of ["", "2026-13-01", "2026-02-30", "2026-1-1", "soon"]) {
    assert.equal(isRealDate(date), false, date)
  }
})
