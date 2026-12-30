"use client"

import { useState } from "react"
import type { z } from "zod"

import { forms } from "@/content"
import { getFieldErrors } from "@/lib/api/api-error"
import {
  checkEnquiry,
  enquiryNotice,
  toOurFields,
  type EnquiryInput,
} from "@/lib/enquiry"
import type { Problem } from "@/lib/schemas/rules"
import { isSpam } from "@/lib/spam"
import type { useSendEnquiryMutation } from "@/queries/enquiries/use-enquiry-mutations"

/**
 * Checks a form, then sends it as an enquiry. Nothing is sent twice by itself,
 * and what was typed stays in the form when a send fails.
 */
export function useEnquiryForm<TValues>(
  schema: z.ZodType<TValues> & { shape: object },
  toInput: (values: TValues) => EnquiryInput,
  /** Passed in, because the urgent form's outlives the booking window. */
  mutation: ReturnType<typeof useSendEnquiryMutation>
) {
  const { mutate, reset, error, isPending, isSuccess } = mutation
  const [problems, setProblems] = useState<Record<string, Problem>>({})
  const [isTrapped, setIsTrapped] = useState(false)

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isPending) return
    const data = new FormData(event.currentTarget)
    if (isSpam(data)) return setIsTrapped(true)
    const values = Object.fromEntries(
      [...data].map(([name, value]) => [name, String(value)])
    )
    const result = checkEnquiry(schema, values, toInput)
    if ("problems" in result) {
      reset()
      setProblems(result.problems)
      return
    }
    setProblems({})
    mutate(result.enquiry)
  }

  const refused = toOurFields(getFieldErrors(error), Object.keys(schema.shape))
  const hasProblems = Object.keys(problems).length > 0
  const errors: Record<string, string> = hasProblems
    ? Object.fromEntries(
        Object.entries(problems).map(([field, problem]) => [
          field,
          forms.errors[problem],
        ])
      )
    : refused.byField
  const notice = hasProblems ? "summary" : error && enquiryNotice(error)
  // "Check the fields below" only helps when one of them is marked.
  const hasMarked = Object.keys(errors).length > 0
  const formError = [
    notice && (notice !== "summary" || hasMarked) && forms.errors[notice],
    ...(hasProblems ? [] : refused.other),
  ]
    .filter(Boolean)
    .join(" ")

  return {
    onSubmit,
    isPending,
    isSent: isSuccess || isTrapped,
    errors,
    formError: formError || undefined,
  }
}
