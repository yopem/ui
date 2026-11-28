import { Box } from "@registry/ark/components/ui/box"
import { VStack } from "@registry/components/ui/vstack"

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
