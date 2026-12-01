"use client"

import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"

import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"

import { customerEntries } from "./customer-shared"
import {
  DirectoryDate,
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryList,
  directoryStyles,
} from "./member-directory-shared"

function renderCustomer(entry: CustomerEntry) {
  return (
    <Flex xstyle={directoryStyles.spread}>
      <Stack xstyle={directoryStyles.tight}>
        <Text xstyle={directoryStyles.name}>{entry.name}</Text>
        <Text xstyle={directoryStyles.meta}>Owner: {entry.owner}</Text>
      </Stack>
      <Text xstyle={directoryStyles.meta}>
        <DirectoryDate value={entry.renewalDate} />
      </Text>
    </Flex>
  )
}

export function Customer02({
  title = "Renewal calendar",
  entries = customerEntries,
}: CustomerDirectoryProps = {}) {
  const renewals = [...entries].sort((first, second) =>
    first.renewalDate.localeCompare(second.renewalDate),
  )

  return (
    <DirectoryFrame
      title={title}
      description="Review renewal dates and check who owns each account."
    >
      {renewals.length ? (
        <DirectoryList
          entries={renewals}
          itemXstyle={directoryStyles.row}
          renderEntry={renderCustomer}
        />
      ) : (
        <DirectoryEmpty>No renewals.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
