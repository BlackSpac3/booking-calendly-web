import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { forms } from "@/content"
import { controlClass } from "@/components/forms/text-field"

/** A labelled native select. Native, so phones show their own picker. */
export function SelectField({
  name,
  label,
  options,
  placeholder,
  defaultValue,
  error,
  isOptional,
}: {
  name: string
  label: string
  options: { value: string; label: string }[]
  placeholder?: string
  defaultValue?: string
  error?: string
  isOptional?: boolean
}) {
  const id = `field-${name}`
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
      <NativeSelect
        id={id}
        name={name}
        defaultValue={defaultValue ?? ""}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={controlClass}
      >
        {placeholder !== undefined && (
          <NativeSelectOption value="">{placeholder}</NativeSelectOption>
        )}
        {options.map((option) => (
          <NativeSelectOption key={option.value} value={option.value}>
            {option.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </Field>
  )
}
