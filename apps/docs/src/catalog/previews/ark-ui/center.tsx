import { Center } from "@registry/components/ui/center"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({ center: { minBlockSize: "8rem" } })

export function Preview() {
  return (
    <Center xstyle={styles.center}>
      <Box asChild>
        <span>No observations selected</span>
      </Box>
    </Center>
  )
}
