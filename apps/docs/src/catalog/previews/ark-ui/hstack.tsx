import { HStack } from "@registry/components/ui/hstack"
import { Box } from "@registry/providers/ark-ui/components/ui/box"

export function Preview() {
  return (
    <HStack>
      <Box asChild>
        <span>Station messages</span>
      </Box>
      <Box asChild aria-label="unread messages">
        <span>3</span>
      </Box>
    </HStack>
  )
}
