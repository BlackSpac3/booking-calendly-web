import { z } from "zod"

import {
  byteLength,
  optionalLine,
  requiredEmail,
  requiredLine,
  requiredPhone,
} from "./rules.ts"

/** The details form, with the API's limits. */
export const visitDetailsSchema = z.object({
  legalName: requiredLine(200),
  preferredName: requiredLine(150),
  phone: requiredPhone(),
  email: requiredEmail(254),
  address: requiredLine(512),
  company: optionalLine(255),
  /** Can have several lines. The API refuses the null character. */
  notes: z
    .string()
    .overwrite((text) => text.replaceAll("\0", "").trim())
    .refine((text) => byteLength(text) <= 65_535, "tooLong"),
})

export type DetailsInput = z.infer<typeof visitDetailsSchema>
