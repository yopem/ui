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
  cluster: { gap: 0 },
  itemTitle: { fontWeight: 600 },
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  list: {
    listStyleType: "none",
    margin: 0,
    padding: 0,
  },
  row: {
    borderBlockStart: `1px solid ${tokens["--border"]}`,
    justifyContent: "space-between",
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
  },
  muted: { color: tokens["--muted-foreground"] },
})

const sessions = [
  {
    device: "Chrome on macOS",
    location: "Current session · San Francisco",
    current: true,
  },
  {
    device: "Safari on iPhone",
    location: "Last active yesterday · San Jose",
    current: false,
  },
  {
    device: "Firefox on Windows",
    location: "Last active June 12 · Oakland",
    current: false,
  },
]

export function Security01() {
  const [ended, setEnded] = useState<readonly string[]>([])
  const lastEnded = ended.at(-1)

  const endSession = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const device = event.currentTarget.value
      setEnded((previous) =>
        previous.includes(device) ? previous : [...previous, device],
      )
    },
  )

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Active sessions</Heading>
          <Text>
            Review devices in this example. Ending a session does not sign
            anyone out.
          </Text>
          <List xstyle={styles.list}>
            {sessions.map(({ device, location, current }) => {
              const isEnded = ended.includes(device)

              return (
                <ListItem key={device}>
                  <Wrap xstyle={styles.row}>
                    <Stack xstyle={styles.cluster}>
                      <Text xstyle={styles.itemTitle}>{device}</Text>
                      <Text xstyle={styles.muted}>{location}</Text>
                    </Stack>
                    {current ? null : (
                      <Button
                        data-block-hover="control"
                        aria-disabled={isEnded}
                        aria-label={`${isEnded ? "Ended session on" : "End session on"} ${device}`}
                        variant="outline"
                        size="sm"
                        value={device}
                        onClick={endSession}
                      >
                        {isEnded ? "Ended" : "End session"}
                      </Button>
                    )}
                  </Wrap>
                </ListItem>
              )
            })}
          </List>
          <output>
            {lastEnded ? `Demo session ended on ${lastEnded}.` : null}
          </output>
        </Stack>
      </CardPanel>
    </Card>
  )
}
