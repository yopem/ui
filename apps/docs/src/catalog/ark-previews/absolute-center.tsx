"use client"

import { Box } from "@registry/ark/components/ui/box"
import { AbsoluteCenter } from "@registry/components/ui/absolute-center"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  area: {
    position: "relative",
    minBlockSize: "8rem",
    borderWidth: 1,
    borderStyle: "solid",
  },
})

export function Preview() {
  return (
    <Box xstyle={styles.area}>
      <AbsoluteCenter>Meeting point</AbsoluteCenter>
    </Box>
  )
}
