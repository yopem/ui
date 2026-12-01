"use client"

import type { MouseEvent } from "react"

import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import {
  Fieldset,
  FieldsetLegend,
} from "@registry/providers/base-ui/components/ui/fieldset"
import { useState } from "react"

import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"

import { CustomerHealth, customerEntries } from "./customer-shared"
import {
  DirectoryFrame,
  DirectoryStatus,
  directoryStyles,
  renderDirectoryList,
} from "./member-directory-shared"

const filters = [
  "All accounts",
  "Needs attention",
  "Onboarding",
  "Healthy",
] as const satisfies readonly (CustomerEntry["health"] | "All accounts")[]

function renderCustomer(entry: CustomerEntry) {
  return (
    <Card>
      <CardPanel>
        <Stack xstyle={directoryStyles.tight}>
          <Text xstyle={directoryStyles.name}>{entry.name}</Text>
          <Text xstyle={directoryStyles.meta}>Owner: {entry.owner}</Text>
          <Flex>
            <CustomerHealth value={entry.health} />
          </Flex>
        </Stack>
      </CardPanel>
    </Card>
  )
}

export function Customer03({
  title = "Account health",
  entries = customerEntries,
}: CustomerDirectoryProps = {}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All accounts")

  const accounts =
    filter === "All accounts"
      ? entries
      : entries.filter((entry) => entry.health === filter)

  const selectFilter = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = filters.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setFilter(option)
    },
  )

  return (
    <DirectoryFrame
      title={title}
      description="Filter accounts by health to plan follow-up work."
    >
      <Fieldset>
        <FieldsetLegend>Account health filters</FieldsetLegend>
        <Flex xstyle={directoryStyles.wrap}>
          {filters.map((option) => (
            <Button
              data-block-hover="control"
              key={option}
              type="button"
              size="sm"
              variant={option === filter ? "default" : "outline"}
              aria-pressed={option === filter}
              value={option}
              onClick={selectFilter}
            >
              {option}
            </Button>
          ))}
        </Flex>
      </Fieldset>
      <DirectoryStatus>
        {accounts.length === 0
          ? "No accounts in this view."
          : `${accounts.length} ${accounts.length === 1 ? "account" : "accounts"}.`}
      </DirectoryStatus>
      {renderDirectoryList({
        entries: accounts,
        xstyle: directoryStyles.grid,
        renderEntry: renderCustomer,
      })}
    </DirectoryFrame>
  )
}
