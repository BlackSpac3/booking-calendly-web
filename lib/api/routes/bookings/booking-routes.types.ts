export type AvailabilityParams = {
  city_id: number
  /** Ids joined with commas, such as "1,2". */
  service_ids: string
  people: number
  /** `from` is included and `to` isn't, both as "2030-01-07". */
  from: string
  to: string
  viewer_timezone?: string
}

export type Slot = {
  /** Identifies the slot. Service and viewer times are labels for it. */
  start_utc: string
  end_utc: string
  service_start: string
  service_end: string
  viewer_start: string
  viewer_end: string
}

export type AvailabilityData = {
  days: { service_date: string; slots: Slot[] }[]
  duration_minutes: number
  service_timezone: string
  viewer_timezone: string
}

export type VisitDetails = {
  legal_name: string
  preferred_name: string
  company?: string
  phone: string
  email: string
  city_id: number
  service_address: string
  service_ids: number[]
  people: number
  special_requests?: string
  viewer_timezone?: string
  start_utc: string
}

export type ReviewData = {
  /** Cleaned up by the server. Send these back unchanged. */
  details: VisitDetails
  city_name: string
  services: { id: number; service_name: string }[]
  duration_minutes: number
  service_timezone: string
  viewer_timezone: string
  slot: Slot
  /** Keep in memory only: never log it, store it or put it in a URL. */
  submission_key: string
}

export type BookingInput = VisitDetails & { submission_key: string }

export type Receipt = {
  public_ref: string
  status: string
  slot: Slot
  duration_minutes: number
  service_timezone: string
  viewer_timezone: string
}
