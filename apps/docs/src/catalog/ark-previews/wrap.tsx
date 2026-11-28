"use client"

import { Box } from "@registry/ark/components/ui/box"
import { Wrap } from "@registry/components/ui/wrap"

export function Preview() {
  return (
    <Wrap>
      <Box asChild>
        <span>Birds</span>
      </Box>
      <Box asChild>
        <span>Water</span>
      </Box>
      <Box asChild>
        <span>Trails</span>
      </Box>
      <Box asChild>
        <span>Weather</span>
      </Box>
    </Wrap>
  )
}
