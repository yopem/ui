import { Box } from "@registry/ark/components/ui/box"
import { HStack } from "@registry/components/ui/hstack"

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
