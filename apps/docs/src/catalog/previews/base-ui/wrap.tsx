"use client"

import { Wrap } from "@registry/components/ui/wrap"
import { Box } from "@registry/providers/base-ui/components/ui/box"

export function Preview() {
  return (
    <Wrap>
      <Box render={<span />}>Birds</Box>
      <Box render={<span />}>Water</Box>
      <Box render={<span />}>Trails</Box>
      <Box render={<span />}>Weather</Box>
    </Wrap>
  )
}
