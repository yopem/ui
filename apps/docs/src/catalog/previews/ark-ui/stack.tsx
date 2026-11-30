import { Stack } from "@registry/components/ui/stack"
import { Box } from "@registry/providers/ark-ui/components/ui/box"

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
