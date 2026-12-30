import { IconMinus, IconPlus } from "@tabler/icons-react"
import { useId } from "react"

import { controlClass } from "@/components/forms/text-field"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { bookingModal } from "@/content"
import { toPeople } from "@/lib/slots"
import { cn } from "@/lib/utils"

const copy = bookingModal.people

/** How many people the visit is for: type it, or step it up and down. */
export function PeopleField({
  value,
  error,
  onChange,
}: {
  /** As typed, so it can be blank for a moment. */
  value: string
  error?: string
  onChange: (value: string) => void
}) {
  const id = useId()
  const people = toPeople(value) ?? 0
  return (
    <Field>
      <FieldLabel htmlFor={id}>{copy.label}</FieldLabel>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label={copy.fewer}
          disabled={people <= 1}
          onClick={() => onChange(String(people - 1))}
        >
          <IconMinus className="size-4" />
        </Button>
        <Input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          maxLength={5}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(controlClass, "w-16 text-center")}
        />
        <Button
          variant="outline"
          size="icon"
          aria-label={copy.more}
          onClick={() => onChange(String(people + 1))}
        >
          <IconPlus className="size-4" />
        </Button>
      </div>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </Field>
  )
}
