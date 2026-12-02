"use client"

import type { MouseEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { List, ListItem } from "@registry/providers/base-ui/components/ui/list"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Users as UsersIcon } from "lucide-react"
import { useId, useState } from "react"

const styles = stylex.create({
  layout: { marginInline: "auto", maxInlineSize: "48rem" },
  groups: {
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 4)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))",
  },
  name: { fontWeight: 600 },
  action: { alignSelf: "start" },
})

const groups = [
  { name: "Design", members: ["Avery Morgan", "Mina Park"] },
  { name: "Engineering", members: ["Alex Chen", "Jules Roy", "Imani Patel"] },
  { name: "Operations", members: ["Mina Park"] },
]

export function Team05() {
  const id = useId()
  const [open, setOpen] = useState<readonly string[]>([])

  const toggleGroup = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const name = event.currentTarget.value
      setOpen((previous) =>
        previous.includes(name)
          ? previous.filter((item) => item !== name)
          : [...previous, name],
      )
    },
  )

  return (
    <Stack xstyle={styles.layout}>
      <Heading>Team groups</Heading>
      <Text>Open a group to view the people in it.</Text>
      <Grid xstyle={styles.groups}>
        {groups.map(({ name, members }, index) => {
          const expanded = open.includes(name)
          const rosterId = `${id}-${index}`

          return (
            <Card key={name}>
              <CardPanel>
                <Stack>
                  <UsersIcon size={20} aria-hidden="true" />
                  <Text xstyle={styles.name}>{name}</Text>
                  <Text>
                    {members.length}{" "}
                    {members.length === 1 ? "member" : "members"}
                  </Text>
                  <Button
                    data-block-hover="control"
                    variant="outline"
                    size="sm"
                    xstyle={styles.action}
                    aria-label={`${expanded ? "Hide" : "Show"} members for ${name}`}
                    aria-expanded={expanded}
                    aria-controls={rosterId}
                    value={name}
                    onClick={toggleGroup}
                  >
                    {expanded ? "Hide members" : "Show members"}
                  </Button>
                  <List id={rosterId} hidden={!expanded}>
                    {members.map((member) => (
                      <ListItem key={member}>{member}</ListItem>
                    ))}
                  </List>
                </Stack>
              </CardPanel>
            </Card>
          )
        })}
      </Grid>
    </Stack>
  )
}
