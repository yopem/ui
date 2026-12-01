"use client"

import { createListCollection } from "@ark-ui/react/select"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@registry/providers/ark-ui/components/ui/select"

interface BlockSelectProps {
  options: readonly { value: string; label: string }[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
  id?: string
  "aria-label"?: string
  "aria-labelledby"?: string
  disabled?: boolean
  required?: boolean
}

export function BlockSelect({
  options,
  value,
  defaultValue = options[0]?.value,
  onValueChange,
  name,
  id,
  disabled,
  required,
  ...labelProps
}: BlockSelectProps) {
  const collection = createListCollection({ items: options })
  const defaultValues = defaultValue === undefined ? undefined : [defaultValue]
  const values = value === undefined ? undefined : [value]
  const ids = id === undefined ? undefined : { trigger: id }

  function selectValue({ value: [nextValue] }: { value: string[] }) {
    if (nextValue !== undefined) onValueChange?.(nextValue)
  }

  return (
    <Select
      collection={collection}
      defaultValue={defaultValues}
      disabled={disabled}
      ids={ids}
      name={name}
      onValueChange={selectValue}
      required={required}
      value={values}
    >
      <SelectTrigger data-block-hover="control" {...labelProps}>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {options.map((option) => (
          <SelectItem key={option.value} item={option}>
            {option.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}
