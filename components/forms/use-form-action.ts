"use client"

import { startTransition, useActionState } from "react"

import { initialFormState, type FormState } from "@/lib/forms"

/**
 * Runs a server action from a form without React's automatic reset, so
 * nothing the person typed is lost when a field needs fixing.
 */
export function useFormAction(
  action: (state: FormState, data: FormData) => Promise<FormState>
) {
  const [state, run, isPending] = useActionState(action, initialFormState)
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    startTransition(() => run(data))
  }
  return { state, onSubmit, isPending }
}
