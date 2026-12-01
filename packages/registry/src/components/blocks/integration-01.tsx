"use client"

import type { ChangeEvent } from "react"

import { Grid } from "@registry/components/ui/grid"
import { NativeSelect } from "@registry/components/ui/native-select"
import { Stack } from "@registry/components/ui/stack"
import { Strong } from "@registry/components/ui/strong"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

import { integrationStyles } from "./integration-shared"

const examples = [
  {
    id: "team-chat",
    name: "Team chat",
    category: "Communication",
    description: "Share release notices in a team channel.",
  },
  {
    id: "mailbox",
    name: "Shared mailbox",
    category: "Communication",
    description: "Route incoming requests to a shared mailbox.",
  },
  {
    id: "task-board",
    name: "Task board",
    category: "Planning",
    description: "Turn an approved request into a task.",
  },
  {
    id: "calendar",
    name: "Team calendar",
    category: "Planning",
    description: "Put confirmed milestones on a team calendar.",
  },
]

const styles = stylex.create({
  filters: { maxInlineSize: "16rem" },
  cards: {
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 13rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 3)`,
  },
})

export function Integration01({
  entries = examples,
}: {
  entries?: readonly {
    id: string
    name: string
    category: string
    description: string
  }[]
} = {}) {
  const categoryId = useId()
  const [category, setCategory] = useState("")

  const categories = [...new Set(entries.map((entry) => entry.category))]
  const activeCategory = categories.includes(category) ? category : ""

  const visible = activeCategory
    ? entries.filter((entry) => entry.category === activeCategory)
    : entries

  const changeCategory = useEventCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      setCategory(event.currentTarget.value)
    },
  )

  return (
    <Stack xstyle={integrationStyles.root}>
      <Stack xstyle={integrationStyles.tight}>
        <Heading>Explore integration options</Heading>
        <Text xstyle={integrationStyles.muted}>
          Browse integration ideas by category. This catalog does not connect to
          services.
        </Text>
      </Stack>
      <Stack xstyle={[integrationStyles.tight, styles.filters]}>
        <Label htmlFor={categoryId}>Integration category</Label>
        <NativeSelect
          id={categoryId}
          value={activeCategory}
          onChange={changeCategory}
        >
          <option value="">All categories</option>
          {categories.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </NativeSelect>
      </Stack>
      <output
        {...stylex.props(integrationStyles.muted, integrationStyles.small)}
      >
        {visible.length} {visible.length === 1 ? "integration" : "integrations"}
      </output>
      <Grid xstyle={styles.cards}>
        {visible.map((entry) => (
          <Stack
            key={entry.id}
            xstyle={[integrationStyles.panel, integrationStyles.tight]}
          >
            <Text xstyle={[integrationStyles.small, integrationStyles.muted]}>
              {entry.category}
            </Text>
            <Text>
              <Strong>{entry.name}</Strong>
            </Text>
            <Text>{entry.description}</Text>
          </Stack>
        ))}
      </Grid>
    </Stack>
  )
}
