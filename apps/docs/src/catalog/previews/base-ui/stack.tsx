import { Stack } from "@registry/components/ui/stack"
import { Box } from "@registry/providers/base-ui/components/ui/box"

export function Preview() {
  return (
    <Stack>
      <Box render={<strong />}>Equipment status</Box>
      <Box render={<span />}>All loan kits have been checked.</Box>
    </Stack>
  )
}
