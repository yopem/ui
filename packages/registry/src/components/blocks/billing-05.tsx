"use client"

import type { MouseEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Fieldset } from "@registry/providers/base-ui/components/ui/fieldset"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Meter } from "@registry/providers/base-ui/components/ui/meter"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  row: { justifyContent: "space-between" },
  group: { gap: tokens["--spacing"] },
  value: { fontVariantNumeric: "tabular-nums" },
})

const periods = ["This month", "Last month"] as const

const usage = [
  {
    name: "Storage",
    unit: "GB",
    maximum: 100,
    "This month": 64,
    "Last month": 52,
  },
  {
    name: "Export jobs",
    unit: "jobs",
    maximum: 500,
    "This month": 175,
    "Last month": 310,
  },
]

export function Billing05() {
  const [period, setPeriod] = useState<(typeof periods)[number]>("This month")

  const selectPeriod = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = periods.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setPeriod(option)
    },
  )

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Usage limits</Heading>
          <Text>Compare sample usage against the limits for each period.</Text>
          <Fieldset aria-label="Usage period">
            <Wrap>
              {periods.map((option) => (
                <Button
                  data-block-hover="control"
                  key={option}
                  size="sm"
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
          {usage.map(({ name, maximum, unit, ...amounts }) => (
            <Stack key={name} xstyle={styles.group}>
              <Wrap xstyle={styles.row}>
                <Text>{name}</Text>
                <Text xstyle={styles.value}>
                  {amounts[period]} of {maximum} {unit}
                </Text>
              </Wrap>
              <Meter
                aria-label={`${name}, ${period.toLowerCase()}`}
                value={amounts[period]}
                max={maximum}
              />
            </Stack>
          ))}
        </Stack>
      </CardPanel>
    </Card>
  )
}
