import assert from "node:assert/strict"
import { test } from "node:test"

import {
  BOOKING_MUTATIONS,
  BOOKING_QUERIES,
} from "./routes/bookings/booking-routes.ts"
import type { VisitDetails } from "./routes/bookings/booking-routes.types.ts"
import { ENQUIRY_MUTATIONS } from "./routes/enquiries/enquiry-routes.ts"
import { SITE_QUERIES } from "./routes/site/site-routes.ts"

const details: VisitDetails = {
  legal_name: "Anne O'Neil-Smith",
  preferred_name: "Anne",
  phone: "+1 (604) 555-0101",
  email: "anne@example.invalid",
  city_id: 2,
  service_address: "Unit 7, 123 Test St",
  service_ids: [1, 2],
  people: 2,
  start_utc: "2030-01-07T15:00:00Z",
}

test("every route uses the method, path and fields from the guide", () => {
  assert.deepEqual(SITE_QUERIES.config.request(), {
    method: "GET",
    url: "/public/config",
  })
  assert.deepEqual(SITE_QUERIES.timezones.request(), {
    method: "GET",
    url: "/public/timezones",
  })

  const params = {
    city_id: 2,
    service_ids: "1,2",
    people: 2,
    from: "2030-01-07",
    to: "2030-01-09",
  }
  assert.deepEqual(BOOKING_QUERIES.availability.request(params), {
    method: "GET",
    url: "/public/availability",
    params,
  })
  assert.deepEqual(BOOKING_MUTATIONS.review.request(details), {
    method: "POST",
    url: "/public/bookings/review",
    data: details,
  })
  const booking = { ...details, submission_key: "key" }
  assert.deepEqual(BOOKING_MUTATIONS.create.request(booking), {
    method: "POST",
    url: "/public/bookings",
    data: booking,
  })

  const enquiry = {
    customer_full_name: "Anne Smith",
    email: "anne@example.com",
    service: "Fingerprinting Services",
    message: "Do you offer evening visits?",
  }
  assert.deepEqual(ENQUIRY_MUTATIONS.send.request(enquiry), {
    method: "POST",
    url: "/v2/submitCustomerEnquiry",
    data: enquiry,
  })
})
