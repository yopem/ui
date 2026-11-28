import { Box } from "@registry/providers/ark-ui/components/ui/box"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  section: {
    paddingBlock: "calc(var(--spacing) * 4)",
    paddingInline: "calc(var(--spacing) * 4)",
  },
})

export function Preview() {
  return (
    <Box asChild xstyle={styles.section}>
      <section>Equipment collection opens at 09:00.</section>
    </Box>
  )
}
