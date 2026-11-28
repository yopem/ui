import { HStack } from "@registry/components/ui/hstack"
import { Box } from "@registry/providers/base-ui/components/ui/box"

export function Preview() {
  return (
    <HStack>
      <Box render={<span />}>Station messages</Box>
      <Box render={<span />} aria-label="unread messages">
        3
      </Box>
    </HStack>
  )
}
