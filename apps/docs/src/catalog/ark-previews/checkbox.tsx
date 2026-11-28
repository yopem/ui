import {
  Checkbox,
  CheckboxPrimitive,
} from "@registry/ark/components/ui/checkbox"

export function Preview() {
  return (
    <Checkbox>
      <CheckboxPrimitive.Label>
        Include a printed trail map
      </CheckboxPrimitive.Label>
    </Checkbox>
  )
}
