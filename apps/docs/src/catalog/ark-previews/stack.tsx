import { Box } from "@registry/ark/components/ui/box"
import { Stack } from "@registry/components/ui/stack"

export function Preview() {
  return (
    <Stack>
      <Box asChild>
        <strong>Equipment status</strong>
      </Box>
      <Box asChild>
        <span>All loan kits have been checked.</span>
      </Box>
    </Stack>
  )
}
