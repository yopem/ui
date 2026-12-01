import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Stat, StatLabel, StatValue } from "@registry/components/ui/stat"
import { Text } from "@registry/components/ui/text"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  page: {
    maxInlineSize: "48rem",
    marginInline: "auto",
    overflowWrap: "anywhere",
  },
  header: {
    padding: `calc(${tokens["--spacing"]} * 6)`,
    gap: tokens["--spacing"],
  },
  detail: { color: tokens["--muted-foreground"] },
  stats: {
    backgroundColor: tokens["--border"],
    borderColor: tokens["--border"],
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: tokens["--radius"],
    gap: 1,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 9rem), 1fr))",
    overflow: "hidden",
  },
  stat: {
    backgroundColor: tokens["--card"],
    padding: `calc(${tokens["--spacing"]} * 6)`,
  },
})

export function Profile05({
  name = "Avery Morgan",
  period = "Last 30 days",
  published = 12,
  reviews = 8,
  activeDays = 19,
}: {
  name?: string
  period?: string
  published?: number
  reviews?: number
  activeDays?: number
} = {}) {
  return (
    <Stack xstyle={styles.page}>
      <Stack xstyle={styles.header}>
        <Heading>{name}: Activity</Heading>
        <Text xstyle={styles.detail}>{period}</Text>
      </Stack>
      <Grid xstyle={styles.stats}>
        <Stat xstyle={styles.stat}>
          <StatLabel>Posts published</StatLabel>
          <StatValue>{published}</StatValue>
        </Stat>
        <Stat xstyle={styles.stat}>
          <StatLabel>Reviews completed</StatLabel>
          <StatValue>{reviews}</StatValue>
        </Stat>
        <Stat xstyle={styles.stat}>
          <StatLabel>Active days</StatLabel>
          <StatValue>{activeDays}</StatValue>
        </Stat>
      </Grid>
    </Stack>
  )
}
