"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"

import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"

import { CustomerHealth, customerEntries } from "./customer-shared"
import {
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryGroup,
  DirectoryTable,
  directoryStyles,
  groupDirectory,
} from "./member-directory-shared"

const columns = [
  { label: "Account", render: (entry: CustomerEntry) => entry.name },
  {
    label: "Customer contact",
    render: (entry: CustomerEntry) => entry.contact,
  },
  {
    label: "Health",
    render: (entry: CustomerEntry) => <CustomerHealth value={entry.health} />,
  },
]

export function Customer05({
  title = "Accounts by owner",
  entries = customerEntries,
}: CustomerDirectoryProps = {}) {
  const owners = groupDirectory(entries, (entry) => entry.owner)

  return (
    <DirectoryFrame
      title={title}
      description="Check which accounts each owner manages."
    >
      {owners.length ? (
        <Stack>
          {owners.map(([owner, accounts]) => (
            <DirectoryGroup key={owner} name={owner}>
              <Text xstyle={directoryStyles.meta}>
                {accounts.length}{" "}
                {accounts.length === 1 ? "account" : "accounts"}
              </Text>
              <DirectoryTable
                title={`Accounts managed by ${owner}`}
                entries={accounts}
                columns={columns}
              />
            </DirectoryGroup>
          ))}
        </Stack>
      ) : (
        <DirectoryEmpty>No accounts.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
