import { Checkbox } from "@registry/providers/base-ui/components/ui/checkbox"
import { Label } from "@registry/providers/base-ui/components/ui/label"

export function Preview() {
  return (
    <Label>
      <Checkbox aria-label="Include a printed trail map" />
      Include a printed trail map
    </Label>
  )
}
