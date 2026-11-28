import { Switch, SwitchPrimitive } from "@registry/ark/components/ui/switch"
import { HStack } from "@registry/components/ui/hstack"

export function Preview() {
  return (
    <HStack>
      <Switch>
        <SwitchPrimitive.Label>Trail condition alerts</SwitchPrimitive.Label>
      </Switch>
      <Switch disabled>
        <SwitchPrimitive.Label>Disabled alerts</SwitchPrimitive.Label>
      </Switch>
    </HStack>
  )
}
