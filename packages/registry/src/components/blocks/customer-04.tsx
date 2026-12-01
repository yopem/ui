"use client"

import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useState } from "react"

import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"

import { CustomerContact, customerEntries } from "./customer-shared"
import {
  DirectoryFrame,
  DirectorySearch,
  directoryStyles,
  matchesDirectory,
  renderDirectoryList,
} from "./member-directory-shared"

function renderCustomer(entry: CustomerEntry) {
  return (
    <Flex xstyle={directoryStyles.spread}>
      <Stack xstyle={directoryStyles.tight}>
        <Text xstyle={directoryStyles.name}>{entry.contact}</Text>
        <Text xstyle={directoryStyles.meta}>{entry.name}</Text>
      </Stack>
      <Text xstyle={directoryStyles.meta}>
        <CustomerContact entry={entry} />
      </Text>
    </Flex>
  )
}

export function Customer04({
  title = "Customer contacts",
  entries = customerEntries,
}: CustomerDirectoryProps = {}) {
  const [query, setQuery] = useState("")

  const matches = entries.filter(({ name, contact, email }) =>
    matchesDirectory(query, name, contact, email),
  )

  return (
    <DirectoryFrame
      title={title}
      description="Find the primary contact for a customer account."
    >
      <DirectorySearch
        label="Search contacts"
        value={query}
        onChange={setQuery}
        count={matches.length}
      />
      {renderDirectoryList({
        entries: matches,
        itemXstyle: directoryStyles.row,
        renderEntry: renderCustomer,
      })}
    </DirectoryFrame>
  )
}
