"use client"

import { Wrap } from "@registry/components/ui/wrap"
import { Box } from "@registry/providers/ark-ui/components/ui/box"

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
