import { Stack } from "@registry/components/ui/stack"
import { Input } from "@registry/providers/base-ui/components/ui/input"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import { useId } from "react"

export function Preview() {
  const id = useId()

  return (
    <Stack>
      <Label htmlFor={id}>Email address</Label>
      <Input id={id} placeholder="nora@example.com" type="email" />
    </Stack>
  )
}
