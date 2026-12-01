import {
  Checkbox,
  CheckboxPrimitive,
} from "@registry/providers/ark-ui/components/ui/checkbox"
import { CheckboxGroup } from "@registry/providers/ark-ui/components/ui/checkbox-group"

const options = [
  { value: "birdwatching", label: "Birdwatching" },
  { value: "audio", label: "Audio recording" },
  { value: "mapping", label: "Trail mapping" },
]

const defaultEquipment = ["birdwatching"]

export function Preview() {
  return (
    <CheckboxGroup
      aria-label="Select equipment"
      defaultValue={defaultEquipment}
    >
      {options.map(({ value, label }) => (
        <Checkbox key={value} value={value}>
          <CheckboxPrimitive.Label>{label}</CheckboxPrimitive.Label>
        </Checkbox>
      ))}
    </CheckboxGroup>
  )
}
