"use client"

import type { MouseEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { List, ListItem } from "@registry/providers/base-ui/components/ui/list"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  muted: { color: tokens["--muted-foreground"] },
  row: { justifyContent: "space-between", alignItems: "center" },
  compact: { gap: tokens["--spacing"] },
  list: { listStyleType: "none", margin: 0, padding: 0 },
  item: {
    borderBlockStart: `1px solid ${tokens["--border"]}`,
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
  },
  title: { fontWeight: 600 },
})

const messages = [
  { title: "Launch checklist", detail: "Avery assigned you a checklist." },
  { title: "Design review", detail: "Morgan invited you to a review." },
]

export function Notification02() {
  const [read, setRead] = useState<string[]>([])
  const unread = messages.length - read.length

  const markRead = useEventCallback((event: MouseEvent<HTMLButtonElement>) => {
    const title = event.currentTarget.value

    setRead((previous) =>
      previous.includes(title) ? previous : [...previous, title],
    )
  })

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Notification inbox</Heading>
          <Text xstyle={styles.muted}>
            Review and mark sample messages as read.
          </Text>

          <output>{unread} unread</output>
          <List xstyle={styles.list}>
            {messages.map(({ title, detail }) => {
              const isRead = read.includes(title)

              return (
                <ListItem key={title} xstyle={styles.item}>
                  <Wrap xstyle={styles.row}>
                    <Stack xstyle={styles.compact}>
                      <Text xstyle={styles.title}>{title}</Text>
                      <Text xstyle={styles.muted}>{detail}</Text>
                    </Stack>
                    <Button
                      data-block-hover="control"
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`Mark ${title} as read`}
                      aria-disabled={isRead}
                      value={title}
                      onClick={markRead}
                    >
                      {isRead ? "Read" : "Mark as read"}
                    </Button>
                  </Wrap>
                </ListItem>
              )
            })}
          </List>
        </Stack>
      </CardPanel>
    </Card>
  )
}
