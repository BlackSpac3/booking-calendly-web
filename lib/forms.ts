import { forms } from "@/content"

export type FormState = {
  status: "idle" | "error" | "sent"
  errors?: Record<string, string>
}

export const initialFormState: FormState = { status: "idle" }

type Rule = "required" | "email" | "phone"

/** Checks the submitted fields against simple rules. Returns errors by field name. */
export function validate(data: FormData, rules: Record<string, Rule[]>) {
  const errors: Record<string, string> = {}
  for (const [name, fieldRules] of Object.entries(rules)) {
    const value = String(data.get(name) ?? "").trim()
    if (fieldRules.includes("required") && !value) {
      errors[name] = forms.errors.required
    } else if (
      fieldRules.includes("email") &&
      value &&
      !/^\S+@\S+\.\S+$/.test(value)
    ) {
      errors[name] = forms.errors.email
    } else if (
      fieldRules.includes("phone") &&
      value &&
      value.replace(/\D/g, "").length < 10
    ) {
      errors[name] = forms.errors.phone
    }
  }
  return errors
}

/** Hidden field that people never fill in. Bots usually do. */
export const HONEYPOT = "website"
export const isSpam = (data: FormData) => Boolean(data.get(HONEYPOT))
