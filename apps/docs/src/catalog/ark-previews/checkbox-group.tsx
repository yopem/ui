import {
  Checkbox,
  CheckboxPrimitive,
} from "@registry/ark/components/ui/checkbox"
import { CheckboxGroup } from "@registry/ark/components/ui/checkbox-group"

const options = [
  { value: "birdwatching", label: "Birdwatching" },
  { value: "audio", label: "Audio recording" },
  { value: "mapping", label: "Trail mapping" },
]

export function Preview() {
  return (
    <CheckboxGroup
      aria-label="Select equipment"
      defaultValue={["birdwatching"]}
    >
      {options.map(({ value, label }) => (
        <Checkbox key={value} value={value}>
          <CheckboxPrimitive.Label>{label}</CheckboxPrimitive.Label>
        </Checkbox>
      ))}
    </CheckboxGroup>
  )
}
