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
import { List, ListItem } from "@registry/providers/base-ui/components/ui/list"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  itemTitle: { fontWeight: 600 },
  card: { marginInline: "auto", maxInlineSize: "40rem" },
  timeline: {
    borderInlineStart: `2px solid ${tokens["--border"]}`,
    display: "grid",
    gap: `calc(${tokens["--spacing"]} * 4)`,
    listStyleType: "none",
    margin: 0,
    paddingInlineStart: `calc(${tokens["--spacing"]} * 4)`,
  },
  date: { color: tokens["--muted-foreground"] },
})

const events = [
  {
    id: "new-device",
    type: "Sign-ins",
    title: "New device signed in",
    detail: "Chrome on macOS · June 21",
  },
  {
    id: "updated-email",
    type: "Account changes",
    title: "Recovery email updated",
    detail: "Account settings · June 18",
  },
  {
    id: "known-device",
    type: "Sign-ins",
    title: "Known device signed in",
    detail: "Safari on iPhone · June 16",
  },
]

const filters = ["All events", "Sign-ins", "Account changes"] as const

export function Security03() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All events")

  const visibleEvents = events.filter(
    (event) => filter === "All events" || event.type === filter,
  )

  const selectFilter = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = filters.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setFilter(option)
    },
  )

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Account activity</Heading>
          <Fieldset aria-label="Filter account activity">
            <Wrap>
              {filters.map((option) => (
                <Button
                  data-block-hover="control"
                  key={option}
                  variant={filter === option ? "default" : "outline"}
                  size="sm"
                  aria-pressed={filter === option}
                  value={option}
                  onClick={selectFilter}
                >
                  {option}
                </Button>
              ))}
            </Wrap>
          </Fieldset>
          <output>
            {visibleEvents.length}{" "}
            {visibleEvents.length === 1 ? "event" : "events"}
          </output>
          <List xstyle={styles.timeline}>
            {visibleEvents.map(({ id, title, detail }) => (
              <ListItem key={id}>
                <Text xstyle={styles.itemTitle}>{title}</Text>
                <Text xstyle={styles.date}>{detail}</Text>
              </ListItem>
            ))}
          </List>
        </Stack>
      </CardPanel>
    </Card>
  )
}
