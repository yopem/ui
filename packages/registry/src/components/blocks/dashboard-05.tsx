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
import { Meter } from "@registry/providers/base-ui/components/ui/meter"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  layout: { marginInline: "auto", maxInlineSize: "52rem" },
  columns: {
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
  },
  row: { justifyContent: "space-between" },
})

const weeks = ["This week", "Next week"] as const

const capacity = [
  { team: "Product", "This week": 82, "Next week": 65 },
  { team: "Operations", "This week": 56, "Next week": 72 },
]

export function Dashboard05() {
  const [week, setWeek] = useState<(typeof weeks)[number]>(weeks[0])

  const selectWeek = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = weeks.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setWeek(option)
    },
  )

  return (
    <Stack xstyle={styles.layout}>
      <Heading>Team capacity</Heading>
      <Text>Compare scheduled capacity for two weeks.</Text>
      <Fieldset aria-label="Capacity week">
        <Wrap>
          {weeks.map((option) => (
            <Button
              key={option}
              size="sm"
              type="button"
              variant={week === option ? "default" : "outline"}
              aria-pressed={week === option}
              value={option}
              onClick={selectWeek}
            >
              {option}
            </Button>
          ))}
        </Wrap>
      </Fieldset>
      <Grid xstyle={styles.columns} aria-live="polite">
        {capacity.map(({ team, ...values }) => (
          <Card key={team}>
            <CardPanel>
              <Stack>
                <Wrap xstyle={styles.row}>
                  <Text>{team}</Text>
                  <Text>{values[week]}%</Text>
                </Wrap>
                <Meter
                  aria-label={`Scheduled capacity: ${team}`}
                  value={values[week]}
                />
              </Stack>
            </CardPanel>
          </Card>
        ))}
      </Grid>
    </Stack>
  )
}
