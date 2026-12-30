export type City = { id: number; name: string }

export type ApiService = {
  id: number
  service_name: string
  description: string | null
  is_bookable: boolean
}

export type PublicConfig = {
  online_booking: boolean
  about_visible: boolean
  /** IANA name. Service dates and times are in this timezone. */
  business_timezone: string
  cities: City[]
  services: ApiService[]
  business_email?: string
  business_phone?: string
  business_address?: string
  other_services_url?: string
}
