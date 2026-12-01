"use client"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Switch } from "@registry/providers/base-ui/components/ui/switch"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId } from "react"

const styles = stylex.create({
  cluster: { gap: tokens["--spacing"] },
  itemTitle: { fontWeight: 600 },
  layout: {
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 6)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
    marginInline: "auto",
    maxInlineSize: "48rem",
  },
  row: {
    alignItems: "center",
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "minmax(0, 1fr) auto",
  },
  muted: { color: tokens["--muted-foreground"] },
})

export function Security02() {
  const id = useId()

  return (
    <Grid xstyle={styles.layout}>
      <Stack>
        <Heading>Security alerts</Heading>
        <Text xstyle={styles.muted}>
          Choose which events to follow. These preferences reset when you leave
          this example.
        </Text>
      </Stack>
      <Card>
        <CardPanel>
          <Stack>
            <Grid xstyle={styles.row}>
              <Stack xstyle={styles.cluster}>
                <Text id={`${id}-sign-in`} xstyle={styles.itemTitle}>
                  New sign-ins
                </Text>
                <Text xstyle={styles.muted}>
                  A device signs in for the first time.
                </Text>
              </Stack>
              <Switch
                data-block-hover="control"
                aria-labelledby={`${id}-sign-in`}
                defaultChecked
              />
            </Grid>
            <Grid xstyle={styles.row}>
              <Stack xstyle={styles.cluster}>
                <Text id={`${id}-summary`} xstyle={styles.itemTitle}>
                  Weekly summary
                </Text>
                <Text xstyle={styles.muted}>
                  A weekly summary of sign-in activity.
                </Text>
              </Stack>
              <Switch
                data-block-hover="control"
                aria-labelledby={`${id}-summary`}
              />
            </Grid>
          </Stack>
        </CardPanel>
      </Card>
    </Grid>
  )
}
