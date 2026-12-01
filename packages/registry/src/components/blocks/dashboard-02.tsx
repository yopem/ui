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
  muted: { color: tokens["--muted-foreground"] },
  row: { justifyContent: "space-between", alignItems: "center" },
  compact: { gap: tokens["--spacing"] },
})

const teams = ["Engineering", "Design"] as const

const projects = {
  Engineering: [
    { title: "Search indexing", percent: 80 },
    { title: "Export service", percent: 45 },
  ],
  Design: [
    { title: "Prototype review", percent: 70 },
    { title: "Navigation study", percent: 35 },
  ],
}

export function Dashboard02() {
  const [team, setTeam] = useState<(typeof teams)[number]>(teams[0])

  const selectTeam = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = teams.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setTeam(option)
    },
  )

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Project progress</Heading>
          <Text xstyle={styles.muted}>Review sample milestones by team.</Text>
          <Fieldset aria-label="Project team">
            <Wrap>
              {teams.map((option) => (
                <Button
                  key={option}
                  size="sm"
                  type="button"
                  variant={team === option ? "default" : "outline"}
                  aria-pressed={team === option}
                  value={option}
                  onClick={selectTeam}
                >
                  {option}
                </Button>
              ))}
            </Wrap>
          </Fieldset>
          <Stack aria-live="polite">
            {projects[team].map(({ title, percent }) => (
              <Stack key={title} xstyle={styles.compact}>
                <Wrap xstyle={styles.row}>
                  <Text>{title}</Text>
                  <Text>{percent}%</Text>
                </Wrap>
                <Meter aria-label={`Completion: ${title}`} value={percent} />
              </Stack>
            ))}
          </Stack>
        </Stack>
      </CardPanel>
    </Card>
  )
}
