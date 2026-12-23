import { useId } from "react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { forms } from "@/content"
import { cn } from "@/lib/utils"

export const controlClass =
  "h-11 text-base focus-visible:shadow-[0_1px_0_0_var(--ring)] md:text-base"

/** A labelled text input or textarea with its hint and error. */
export function TextField({
  name,
  label,
  hint,
  error,
  isOptional,
  isMultiline,
  className,
  ...props
}: {
  name: string
  label: string
  hint?: string
  error?: string
  isOptional?: boolean
  isMultiline?: boolean
} & React.ComponentProps<"input">) {
  // Unique per form: the booking modal can open over the contact form.
  const id = `${useId()}-${name}`
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
    undefined
  const shared = {
    id,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  }
  return (
    <Field className={className}>
      <FieldLabel htmlFor={id}>
        {label}
        {isOptional && (
          <span className="font-normal text-muted-foreground">
            {forms.fields.optional}
          </span>
        )}
      </FieldLabel>
      {isMultiline ? (
        <Textarea
          {...shared}
          defaultValue={props.defaultValue}
          placeholder={props.placeholder}
          className={cn(controlClass, "h-auto min-h-24")}
        />
      ) : (
        <Input
          {...shared}
          required={!isOptional}
          className={controlClass}
          {...props}
        />
      )}
      {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </Field>
  )
}
