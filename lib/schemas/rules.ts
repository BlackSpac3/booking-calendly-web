import { z } from "zod"

/** What can be wrong with a field. Each is a key of `forms.errors`. */
export type Problem = "required" | "email" | "phone" | "tooLong"

const encoder = new TextEncoder()
/** Some of the API's limits count UTF-8 bytes, where "é" is two. */
export const byteLength = (text: string) => encoder.encode(text).length

/** Text on one line, without tabs and other characters nobody can see. */
export const cleanLine = (text: string) =>
  text.replace(/[\u0000-\u001f\u007f-\u009f]+/g, " ").trim()

/** Counts characters, so an emoji or an accented letter is one. */
const isWithin = (maxLength: number) => (text: string) =>
  [...text].length <= maxLength

export const optionalLine = (maxLength = Infinity) =>
  z.string().overwrite(cleanLine).refine(isWithin(maxLength), "tooLong")

export const requiredLine = (maxLength = Infinity) =>
  z
    .string()
    .overwrite(cleanLine)
    .min(1, "required")
    .refine(isWithin(maxLength), "tooLong")

/** Text that can have several lines. */
export const optionalText = () => z.string().trim()

export const requiredText = () => z.string().trim().min(1, "required")

export const requiredEmail = (maxBytes: number) =>
  requiredLine()
    .regex(/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/, "email")
    .refine((email) => byteLength(email) <= maxBytes, "email")

/** 7 to 15 digits, with spaces, brackets, dots and hyphens allowed. */
const isPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "").length
  return (
    phone.length <= 40 &&
    digits >= 7 &&
    digits <= 15 &&
    /^\+?[\d\s().-]+$/.test(phone)
  )
}

export const requiredPhone = () => requiredLine().refine(isPhone, "phone")

export const optionalPhone = () =>
  optionalLine().refine((phone) => !phone || isPhone(phone), "phone")

/** The first problem with each field, by field name. */
export function toProblems<TField extends string = string>(
  error: z.ZodError
): Partial<Record<TField, Problem>> {
  const problems: Partial<Record<string, Problem>> = {}
  for (const { path, message } of error.issues) {
    problems[String(path[0])] ??= message as Problem
  }
  return problems as Partial<Record<TField, Problem>>
}
