import { Input } from "@registry/ark/components/ui/input"
import { Label } from "@registry/ark/components/ui/label"
import { Stack } from "@registry/components/ui/stack"

export function Preview() {
  return (
    <Stack>
      <Label htmlFor="ark-label-preview">Station name</Label>
      <Input id="ark-label-preview" />
    </Stack>
  )
}
