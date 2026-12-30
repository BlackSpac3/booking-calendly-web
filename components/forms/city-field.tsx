"use client"

import { SelectField } from "@/components/forms/select-field"
import { TextField } from "@/components/forms/text-field"
import { forms } from "@/content"
import { useSiteDetails } from "@/hooks/use-site-details"

const { fields } = forms

/** A list of the cities we visit, or a text field while there's no list. */
export function CityField({
  defaultValue,
  error,
  isOptional,
}: {
  defaultValue?: string
  error?: string
  isOptional?: boolean
}) {
  const { cities } = useSiteDetails()
  const shared = { name: "city", label: fields.city, error, isOptional }
  if (cities.length === 0) {
    return <TextField {...shared} defaultValue={defaultValue} />
  }
  return (
    <SelectField
      {...shared}
      placeholder={fields.cityPlaceholder}
      emptyLabel={isOptional ? fields.cityPlaceholder : undefined}
      defaultValue={
        cities.some(({ name }) => name === defaultValue) ? defaultValue : ""
      }
      options={cities.map(({ name }) => ({ value: name, label: name }))}
    />
  )
}
