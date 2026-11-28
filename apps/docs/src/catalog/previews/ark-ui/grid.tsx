import { Grid } from "@registry/components/ui/grid"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  grid: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "calc(var(--spacing) * 4)",
  },
})

export function Preview() {
  return (
    <Grid xstyle={styles.grid}>
      <Box asChild>
        <span>Bird sightings</span>
      </Box>
      <Box asChild>
        <span>Water samples</span>
      </Box>
    </Grid>
  )
}
