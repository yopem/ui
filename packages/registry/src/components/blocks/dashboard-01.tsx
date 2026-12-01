"use client"

import type { MouseEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Fieldset } from "@registry/providers/base-ui/components/ui/fieldset"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  layout: { marginInline: "auto", maxInlineSize: "52rem" },
  columns: {
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
  },
  muted: { color: tokens["--muted-foreground"] },
  value: {
    fontSize: "1.75rem",
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
  },
})

const periods = ["Last 7 days", "Last 30 days"] as const

const metrics = {
  "Last 7 days": [
    ["Orders", "34"],
    ["Revenue", "$2,480"],
    ["Open requests", "6"],
  ],
  "Last 30 days": [
    ["Orders", "128"],
    ["Revenue", "$9,620"],
    ["Open requests", "19"],
  ],
}

export function Dashboard01() {
  const [period, setPeriod] = useState<(typeof periods)[number]>(periods[0])

  const selectPeriod = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = periods.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setPeriod(option)
    },
  )

  return (
    <Stack xstyle={styles.layout}>
      <Heading>Workspace overview</Heading>
      <Text>Compare sample totals for two periods.</Text>
      <Fieldset aria-label="Reporting period">
        <Wrap>
          {periods.map((option) => (
            <Button
              key={option}
              size="sm"
              type="button"
              variant={period === option ? "default" : "outline"}
              aria-pressed={period === option}
              value={option}
              onClick={selectPeriod}
            >
              {option}
            </Button>
          ))}
        </Wrap>
      </Fieldset>
      <Grid xstyle={styles.columns} aria-live="polite">
        {metrics[period].map(([label, value]) => (
          <Card key={label}>
            <CardPanel>
              <Stack>
                <Text xstyle={styles.muted}>{label}</Text>
                <Text xstyle={styles.value}>{value}</Text>
              </Stack>
            </CardPanel>
          </Card>
        ))}
      </Grid>
    </Stack>
  )
}
