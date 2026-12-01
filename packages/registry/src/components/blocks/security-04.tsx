"use client"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Checkbox } from "@registry/providers/base-ui/components/ui/checkbox"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId } from "react"

const styles = stylex.create({
  cluster: { gap: tokens["--spacing"] },
  itemTitle: { fontWeight: 600 },
  card: { marginInline: "auto", maxInlineSize: "36rem" },
  task: {
    alignItems: "start",
    backgroundColor: tokens["--muted"],
    borderRadius: tokens["--radius-sm"],
    gap: `calc(${tokens["--spacing"]} * 3)`,
    gridTemplateColumns: "auto minmax(0, 1fr)",
    padding: `calc(${tokens["--spacing"]} * 4)`,
  },
})

const steps = [
  {
    id: "email",
    title: "Check the recovery email",
    description: "Make sure you can open the recovery inbox.",
  },
  {
    id: "codes",
    title: "Locate saved recovery codes",
    description: "Check where your codes are stored. Do not enter them here.",
  },
  {
    id: "device",
    title: "Check the backup device",
    description: "Make sure the backup device is available.",
  },
]

export function Security04() {
  const id = useId()

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Recovery checklist</Heading>
          <Text>
            Mark each item after you check it. This list does not verify or
            change your account.
          </Text>
          {steps.map(({ id: stepId, title, description }) => (
            <Grid key={stepId} xstyle={styles.task}>
              <Checkbox
                data-block-hover="control"
                aria-labelledby={`${id}-${stepId}`}
              />
              <Stack xstyle={styles.cluster}>
                <Text id={`${id}-${stepId}`} xstyle={styles.itemTitle}>
                  {title}
                </Text>
                <Text>{description}</Text>
              </Stack>
            </Grid>
          ))}
        </Stack>
      </CardPanel>
    </Card>
  )
}
