"use client"

import type { SelectValueChangeDetails } from "@ark-ui/react/select"

import { createListCollection } from "@ark-ui/react/select"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@registry/providers/ark-ui/components/ui/select"
import { useState } from "react"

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

function getSelectProps(
  defaultValue: string | undefined,
  value: string | undefined,
  id: string | undefined,
) {
  return {
    defaultValue: defaultValue === undefined ? undefined : [defaultValue],
    value: value === undefined ? undefined : [value],
    ids: id === undefined ? undefined : { trigger: id },
  }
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

  const [selectProps, setSelectProps] = useState(() =>
    getSelectProps(defaultValue, value, id),
  )

  if (
    selectProps.defaultValue?.[0] !== defaultValue ||
    selectProps.value?.[0] !== value ||
    selectProps.ids?.trigger !== id
  )
    setSelectProps(getSelectProps(defaultValue, value, id))

  const selectValue = useEventCallback(
    ({
      value: [nextValue],
    }: SelectValueChangeDetails<BlockSelectProps["options"][number]>) => {
      if (nextValue !== undefined) onValueChange?.(nextValue)
    },
  )

  return (
    <Select
      collection={collection}
      disabled={disabled}
      name={name}
      onValueChange={selectValue}
      required={required}
      {...selectProps}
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
