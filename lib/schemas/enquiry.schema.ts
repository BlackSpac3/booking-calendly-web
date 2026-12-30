import { z } from "zod"

import type { Enquiry } from "../api/routes/enquiries/enquiry-routes.types.ts"
import {
  byteLength,
  optionalLine,
  optionalPhone,
  optionalText,
  requiredEmail,
  requiredLine,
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
  firstName: requiredLine(),
  lastName: optionalLine(),
  email: requiredEmail(150),
  phone: optionalPhone(),
  topic: optionalLine(),
  city: optionalLine(),
  message: requiredText(),
})

/** The urgent request form. */
export const urgentFormSchema = z.object({
  firstName: requiredLine(),
  lastName: requiredLine(),
  email: requiredEmail(150),
  phone: requiredPhone(),
  city: requiredLine(),
  deadline: requiredLine(),
  need: optionalText(),
})
