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
import { useSendEnquiryMutation } from "@/queries/enquiries/use-enquiry-mutations"

/**
 * Checks a form, then sends it as an enquiry. Nothing is sent twice by itself,
 * and what was typed stays in the form when a send fails.
 */
export function useEnquiryForm<TValues>(
  schema: z.ZodType<TValues>,
  toInput: (values: TValues) => EnquiryInput
) {
  const { mutate, reset, error, isPending, isSuccess } =
    useSendEnquiryMutation()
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

  const hasProblems = Object.keys(problems).length > 0
  const errors: Record<string, string> = hasProblems
    ? Object.fromEntries(
        Object.entries(problems).map(([field, problem]) => [
          field,
          forms.errors[problem],
        ])
      )
    : toOurFields(getFieldErrors(error))
  const notice = hasProblems ? "summary" : error && enquiryNotice(error)

  return {
    onSubmit,
    isPending,
    isSent: isSuccess || isTrapped,
    errors,
    formError: notice ? forms.errors[notice] : undefined,
  }
}
