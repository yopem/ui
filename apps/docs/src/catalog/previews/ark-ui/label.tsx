import { Stack } from "@registry/components/ui/stack"
import { Input } from "@registry/providers/ark-ui/components/ui/input"
import { Label } from "@registry/providers/ark-ui/components/ui/label"

export function Preview() {
  return (
    <Stack>
      <Label htmlFor="ark-label-preview">Station name</Label>
      <Input id="ark-label-preview" />
    </Stack>
  )
}
