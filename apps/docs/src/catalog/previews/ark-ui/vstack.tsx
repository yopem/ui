import { VStack } from "@registry/components/ui/vstack"
import { Box } from "@registry/providers/ark-ui/components/ui/box"

export function Preview() {
  return (
    <VStack>
      <Box asChild>
        <strong>Kit ready</strong>
      </Box>
      <Box asChild>
        <span>Collect it at the station desk.</span>
      </Box>
    </VStack>
  )
}
