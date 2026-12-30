import { useId } from "react"

import { controlClass } from "@/components/forms/text-field"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { forms } from "@/content"

/** A labelled select with its error. It submits "" when nothing is chosen. */
export function SelectField({
  name,
  label,
  options,
  placeholder,
  emptyLabel,
  defaultValue,
  value,
  onChange,
  error,
  isOptional,
}: {
  name: string
  label: string
  options: { value: string; label: string }[]
  /** Shown until something is chosen. */
  placeholder?: string
  /** Adds a first row that means "no choice", so a choice can be undone. */
  emptyLabel?: string
  defaultValue?: string
  /** With `onChange`, for a select that acts as soon as it's changed. */
  value?: string
  onChange?: (value: string) => void
  error?: string
  isOptional?: boolean
}) {
  // Unique per form: the booking modal can open over the contact form.
  const id = `${useId()}-${name}`
  const items = emptyLabel
    ? [{ value: null, label: emptyLabel }, ...options]
    : options
  return (
    <Field>
      <FieldLabel htmlFor={id}>
        {label}
        {isOptional && (
          <span className="font-normal text-muted-foreground">
            {forms.fields.optional}
          </span>
        )}
      </FieldLabel>
      <Select
        name={name}
        items={items}
        {...(onChange
          ? {
              value: value || null,
              onValueChange: (next: string | null) => onChange(next ?? ""),
            }
          : { defaultValue: defaultValue || null })}
      >
        <SelectTrigger
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={controlClass}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value ?? ""} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </Field>
  )
}
