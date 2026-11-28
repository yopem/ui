import { VStack } from "@registry/components/ui/vstack"
import { Box } from "@registry/providers/base-ui/components/ui/box"

export function Preview() {
  return (
    <VStack>
      <Box render={<strong />}>Kit ready</Box>
      <Box render={<span />}>Collect it at the station desk.</Box>
    </VStack>
  )
}
