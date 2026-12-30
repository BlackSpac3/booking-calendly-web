import assert from "node:assert/strict"
import { test } from "node:test"

import type { PublicConfig } from "./routes/site/site-routes.types.ts"
import { toSiteDetails, type OwnDetails } from "./site-details.ts"

const own: OwnDetails = {
  phone: { display: "1 (672) 472-5666", href: "tel:+16724725666" },
  email: "[Email]",
  otherServicesUrl: "https://own.example/",
  areaText: "Langley and the Fraser Valley",
  services: [
    {
      id: "fingerprinting",
      name: "Fingerprinting",
      apiName: /fingerprint/,
      isBookable: true,
    },
    {
      id: "id-verification",
      name: "Identity verification",
      apiName: /^identity verification/,
      isBookable: true,
    },
    {
      id: "documents",
      name: "Affidavits and declarations",
      apiName: /affidavit|commission|declaration|oath|notari[sz]/,
      isMatchedFirst: true,
      isBookable: false,
    },
  ],
}

const service = (id: number, service_name: string, is_bookable = true) => ({
  id,
  service_name,
  description: null,
  is_bookable,
})

const config = (changes: Partial<PublicConfig> = {}): PublicConfig => ({
  online_booking: true,
  about_visible: true,
  business_timezone: "America/Vancouver",
  cities: [],
  services: [],
  ...changes,
})

const cities = (...names: string[]) =>
  names.map((name, index) => ({ id: index + 1, name }))

test("uses the backend's contact details and hides the ones it leaves out", () => {
  const details = toSiteDetails(
    config({ business_phone: "+1 306 555 0110", online_booking: false }),
    own
  )
  assert.deepEqual(details.phone, {
    display: "+1 306 555 0110",
    href: "tel:+13065550110",
  })
  assert.equal(details.email, undefined)
  assert.equal(details.address, undefined)
  assert.equal(details.otherServicesUrl, undefined)
  assert.equal(details.isPaused, true)
  assert.equal(toSiteDetails(config(), own).phone, undefined)
})

test("dials Canadian numbers written without a plus", () => {
  for (const business_phone of ["1 (672) 472-5666", "672.472.5666"]) {
    const { phone } = toSiteDetails(config({ business_phone }), own)
    assert.deepEqual(phone, {
      display: business_phone,
      href: "tel:+16724725666",
    })
  }
})

test("falls back to the site's own details until the config loads, or if it fails", () => {
  assert.deepEqual(toSiteDetails(null, own), {
    isPaused: false,
    isAboutVisible: true,
    phone: own.phone,
    email: undefined,
    address: undefined,
    otherServicesUrl: "https://own.example/",
    cities: [],
    cityList: "Langley and the Fraser Valley",
    services: [],
    bookableIds: ["fingerprinting", "id-verification"],
  })
})

test("never shows a [placeholder] email", () => {
  assert.equal(toSiteDetails(null, own).email, undefined)
  const real = { ...own, email: "hello@example.com" }
  assert.equal(toSiteDetails(null, real).email, "hello@example.com")
})

test("only accepts an https other-services link", () => {
  const link = (other_services_url: string) =>
    toSiteDetails(config({ other_services_url }), own).otherServicesUrl
  assert.equal(link("https://example.com/a"), "https://example.com/a")
  assert.equal(link("javascript:alert(1)"), undefined)
  assert.equal(link("http://example.com"), undefined)
  assert.equal(link("nonsense"), undefined)
})

test("lists cities in a sentence", () => {
  const list = (...names: string[]) =>
    toSiteDetails(config({ cities: cities(...names) }), own).cityList
  assert.equal(list("Surrey"), "Surrey")
  assert.equal(list("Surrey", "Langley"), "Surrey and Langley")
  assert.equal(list("Surrey", "Langley", "Delta"), "Surrey, Langley and Delta")
  assert.equal(list(), own.areaText)
})

test("matches services by name, ignoring case, spaces and hyphens", () => {
  const { services, bookableIds } = toSiteDetails(
    config({
      services: [
        service(1, " fingerprinting-services "),
        service(3, "Identity Verification Services", false),
      ],
    }),
    own
  )
  assert.deepEqual(services, [
    {
      id: 1,
      name: "Fingerprinting",
      description: undefined,
      siteId: "fingerprinting",
      canBook: true,
    },
    {
      id: 3,
      name: "Identity verification",
      description: undefined,
      siteId: "id-verification",
      canBook: false,
    },
  ])
  assert.deepEqual(bookableIds, ["fingerprinting"])
})

test("keeps a service off booking when the site says no", () => {
  for (const name of [
    "commissioner-for-taking-affidavits",
    "Affidavits at home",
    "statutory-declarations",
    "Fingerprinting and commissioning of documents",
  ]) {
    const details = toSiteDetails(config({ services: [service(2, name)] }), own)
    assert.equal(details.services[0].name, "Affidavits and declarations")
    assert.equal(details.services[0].canBook, false)
    assert.deepEqual(details.bookableIds, [])
  }
})

test("shows a service the site doesn't know under the backend's name", () => {
  const { services } = toSiteDetails(
    config({
      services: [service(8, "on-site-photos"), service(9, "Drop-off")],
    }),
    own
  )
  assert.equal(services[0].name, "On site photos")
  assert.equal(services[0].siteId, undefined)
  assert.equal(services[0].canBook, true)
  assert.equal(services[1].name, "Drop-off")
})

test("copes with empty lists sent as null", () => {
  const empty = { ...config(), cities: null, services: null }
  const details = toSiteDetails(empty as unknown as PublicConfig, own)
  assert.deepEqual(details.cities, [])
  assert.deepEqual(details.services, [])
  assert.equal(details.cityList, own.areaText)
})

test("works in browsers without URL.parse", () => {
  const { parse } = URL
  try {
    Reflect.deleteProperty(URL, "parse")
    const { otherServicesUrl } = toSiteDetails(
      config({ other_services_url: "https://example.com/a" }),
      own
    )
    assert.equal(otherServicesUrl, "https://example.com/a")
  } finally {
    URL.parse = parse
  }
})
