"use client"

import type { MouseEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Fieldset } from "@registry/providers/base-ui/components/ui/fieldset"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { List, ListItem } from "@registry/providers/base-ui/components/ui/list"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  muted: { color: tokens["--muted-foreground"] },
  list: { margin: 0, paddingInlineStart: `calc(${tokens["--spacing"]} * 5)` },
  event: {
    paddingBlock: `calc(${tokens["--spacing"]} * 2)`,
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
  },
})

const filters = ["All activity", "Updates", "Comments"] as const

const activity = [
  {
    category: "Updates",
    text: "Morgan published the delivery schedule.",
    dateTime: "2026-05-14T11:00:00Z",
    label: "May 14, 11:00 UTC",
  },
  {
    category: "Comments",
    text: "Avery reviewed the launch plan.",
    dateTime: "2026-05-14T10:30:00Z",
    label: "May 14, 10:30 UTC",
  },
  {
    category: "Updates",
    text: "Riley added a workspace guide.",
    dateTime: "2026-05-13T15:00:00Z",
    label: "May 13, 15:00 UTC",
  },
]

export function Dashboard04() {
  const [filter, setFilter] = useState<(typeof filters)[number]>(filters[0])

  const visible = activity.filter(
    ({ category }) => filter === "All activity" || category === filter,
  )

  const selectFilter = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = filters.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setFilter(option)
    },
  )

  return (
    <Stack xstyle={styles.card}>
      <Heading>Workspace activity</Heading>
      <Text xstyle={styles.muted}>Filter recent sample events.</Text>
      <Fieldset aria-label="Activity type">
        <Wrap>
          {filters.map((option) => (
            <Button
              key={option}
              size="sm"
              type="button"
              variant={filter === option ? "default" : "outline"}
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
        {visible.length} {visible.length === 1 ? "event" : "events"}
      </output>
      <List xstyle={styles.list}>
        {visible.map(({ text, label, dateTime }) => (
          <ListItem key={text} xstyle={styles.event}>
            <Text>{text}</Text>
            <time dateTime={dateTime} {...stylex.props(styles.muted)}>
              {label}
            </time>
          </ListItem>
        ))}
      </List>
    </Stack>
  )
}
