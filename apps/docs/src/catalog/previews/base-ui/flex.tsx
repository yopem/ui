import { Flex } from "@registry/components/ui/flex"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  flex: { alignItems: "center", gap: "calc(var(--spacing) * 4)" },
})

export function Preview() {
  return (
    <Flex xstyle={styles.flex}>
      <Box render={<span />}>East gate</Box>
      <Box render={<span />}>07:00</Box>
    </Flex>
  )
}
