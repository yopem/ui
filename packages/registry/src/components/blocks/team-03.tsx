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
import { List, ListItem } from "@registry/providers/base-ui/components/ui/list"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  layout: {
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 6)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
    marginInline: "auto",
    maxInlineSize: "48rem",
  },
  name: { fontWeight: 600 },
})

const roles = ["Owner", "Member", "Guest"] as const

const permissions = {
  Owner: ["Manage workspace settings", "Invite members", "Edit projects"],
  Member: ["Create projects", "Edit shared projects", "Comment on shared work"],
  Guest: ["View assigned projects", "Comment on assigned work"],
}

export function Team03() {
  const [role, setRole] = useState<(typeof roles)[number]>("Owner")

  const selectRole = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = roles.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setRole(option)
    },
  )

  return (
    <Grid xstyle={styles.layout}>
      <Stack>
        <Heading>Role permissions</Heading>
        <Text>
          Select a role to view its example permissions. This guide does not
          change anyone’s access.
        </Text>
        <Fieldset aria-label="Team roles">
          <Wrap>
            {roles.map((option) => (
              <Button
                data-block-hover="control"
                key={option}
                size="sm"
                variant={role === option ? "default" : "outline"}
                aria-pressed={role === option}
                value={option}
                onClick={selectRole}
              >
                {option}
              </Button>
            ))}
          </Wrap>
        </Fieldset>
      </Stack>
      <Card>
        <CardPanel>
          <Stack>
            <Text xstyle={styles.name}>{role} permissions</Text>
            <List>
              {permissions[role].map((permission) => (
                <ListItem key={permission}>{permission}</ListItem>
              ))}
            </List>
          </Stack>
        </CardPanel>
      </Card>
    </Grid>
  )
}
