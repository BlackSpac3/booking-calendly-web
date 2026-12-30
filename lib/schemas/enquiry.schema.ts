import { z } from "zod"

import type { Enquiry } from "../api/routes/enquiries/enquiry-routes.types.ts"
import {
  byteLength,
  optionalPhone,
  optionalText,
  requiredEmail,
  requiredPhone,
  requiredText,
} from "./rules.ts"

const requiredWithin = (maxBytes: number) =>
  requiredText().refine((text) => byteLength(text) <= maxBytes, "tooLong")

/** The API's own limits. */
export const enquirySchema: z.ZodType<Enquiry> = z.object({
  customer_full_name: requiredWithin(200),
  email: requiredEmail(150),
  service: requiredWithin(200),
  message: requiredWithin(10_000),
})

/** The contact form. Its lengths are checked on the finished enquiry. */
export const contactFormSchema = z.object({
  firstName: requiredText(),
  lastName: optionalText(),
  email: requiredEmail(150),
  phone: optionalPhone(),
  topic: optionalText(),
  city: optionalText(),
  message: requiredText(),
})

/** The urgent request form. */
export const urgentFormSchema = z.object({
  firstName: requiredText(),
  lastName: requiredText(),
  email: requiredEmail(150),
  phone: requiredPhone(),
  city: requiredText(),
  deadline: requiredText(),
  need: optionalText(),
})
