import { Flex } from "@registry/components/ui/flex"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  flex: { alignItems: "center", gap: "calc(var(--spacing) * 4)" },
})

export function Preview() {
  return (
    <Flex xstyle={styles.flex}>
      <Box asChild>
        <span>East gate</span>
      </Box>
      <Box asChild>
        <span>07:00</span>
      </Box>
    </Flex>
  )
}
