"use client"

import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@registry/providers/base-ui/components/ui/select"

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
  function selectValue(nextValue: string | null) {
    if (nextValue !== null) onValueChange?.(nextValue)
  }

  return (
    <Select
      defaultValue={defaultValue}
      disabled={disabled}
      items={options}
      name={name}
      onValueChange={selectValue}
      required={required}
      value={value}
    >
      <SelectTrigger data-block-hover="control" id={id} {...labelProps}>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false}>
        {options.map(({ value: optionValue, label }) => (
          <SelectItem key={optionValue} value={optionValue}>
            {label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}
