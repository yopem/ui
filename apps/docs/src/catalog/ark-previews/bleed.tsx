"use client"

import { Box } from "@registry/ark/components/ui/box"
import { Bleed } from "@registry/components/ui/bleed"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({ area: { paddingInline: "2rem" } })

export function Preview() {
  return (
    <Box xstyle={styles.area}>
      <Bleed>Wetland route map</Bleed>
    </Box>
  )
}
