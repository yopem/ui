import {
  Radio,
  RadioGroup,
  RadioGroupPrimitive,
} from "@registry/providers/ark-ui/components/ui/radio-group"

const options = [
  { value: "birdwatching", label: "Birdwatching" },
  { value: "audio", label: "Audio recording" },
  { value: "mapping", label: "Trail mapping" },
]

export function Preview() {
  return (
    <RadioGroup aria-label="Survey equipment" defaultValue="birdwatching">
      {options.map(({ value, label }) => (
        <Radio key={value} value={value}>
          <RadioGroupPrimitive.ItemText>{label}</RadioGroupPrimitive.ItemText>
        </Radio>
      ))}
    </RadioGroup>
  )
}
