import { HStack } from "@registry/components/ui/hstack"
import {
  Switch,
  SwitchPrimitive,
} from "@registry/providers/ark-ui/components/ui/switch"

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
