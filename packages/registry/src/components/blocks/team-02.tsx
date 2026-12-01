"use client"

import type { ChangeEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import {
  Field,
  FieldLabel,
} from "@registry/providers/base-ui/components/ui/field"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Input } from "@registry/providers/base-ui/components/ui/input"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

const styles = stylex.create({
  layout: { marginInline: "auto", maxInlineSize: "48rem" },
  directory: {
    gap: `calc(${tokens["--spacing"]} * 3)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 13rem), 1fr))",
  },
  name: { fontWeight: 600 },
  email: { color: tokens["--muted-foreground"], overflowWrap: "anywhere" },
})

const people = [
  { name: "Avery Morgan", email: "avery@example.com", role: "Owner" },
  { name: "Alex Chen", email: "alex@example.com", role: "Member" },
  { name: "Mina Park", email: "mina@example.com", role: "Guest" },
]

export function Team02() {
  const inputId = useId()
  const [query, setQuery] = useState("")
  const search = query.trim().toLowerCase()

  const results = people.filter(({ name, email, role }) =>
    `${name} ${email} ${role}`.toLowerCase().includes(search),
  )

  const changeQuery = useEventCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setQuery(event.currentTarget.value)
    },
  )

  return (
    <Stack xstyle={styles.layout}>
      <Heading>Team directory</Heading>
      <Field>
        <FieldLabel htmlFor={inputId}>
          Search members by name, email, or role
        </FieldLabel>
        <Input
          id={inputId}
          type="search"
          value={query}
          onChange={changeQuery}
        />
      </Field>
      <output>
        {results.length === 0
          ? "No members match your search."
          : `${results.length} ${results.length === 1 ? "member" : "members"}`}
      </output>
      <Grid xstyle={styles.directory}>
        {results.map(({ name, email, role }) => (
          <Card key={email}>
            <CardPanel>
              <Text xstyle={styles.name}>{name}</Text>
              <Text xstyle={styles.email}>{email}</Text>
              <Text>{role}</Text>
            </CardPanel>
          </Card>
        ))}
      </Grid>
    </Stack>
  )
}
